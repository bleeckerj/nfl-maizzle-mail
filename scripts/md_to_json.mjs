#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { templateOrigin } from '../lib/newsletter-core/template-origin.mjs';

/**
 * Converts Markdown frontmatter to JSON for Maizzle templates
 * Usage: node scripts/md_to_json.mjs content/2025-10-07.md [data/newsletter.json] [--template=templatename]
 */

/**
 * Converts double newlines to proper paragraph tags in text content
 * @param {string} text - Text with potential double newlines
 * @param {string} template - Template name for context-specific styling
 * @returns {string} HTML with proper paragraph tags and inline styles
 */
function convertToParagraphs(text, template = 'default') {
  if (!text || typeof text !== 'string') return text;

  // Some newsletter fields intentionally contain authored HTML. Wrapping an
  // existing block fragment in another paragraph creates invalid nested <p>
  // markup; Maizzle reparses that into empty paragraphs with default styles.
  // Preserve block HTML and let the owning renderer apply its styles.
  if (/<\/?(?:p|img|div|h[1-6]|ul|ol|blockquote)\b/i.test(text)) {
    return text;
  }
  
  // Split on double newlines (or more) to separate paragraphs
  const paragraphs = text
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(p => p.length > 0);
  
  // Define paragraph styles based on template
  let paragraphStyle = '';
  switch (template) {
    case 'atlantic-complete':
      paragraphStyle = 'margin: 0 0 24px 0; padding: 0; font-family: \'Lyon Text\', Georgia, serif; font-size: 17px; line-height: 1.4; color: #21272c;';
      break;
    case 'wirecutter':
      paragraphStyle = 'margin: 0 0 16px 0; padding: 0; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.5; color: #333;';
      break;
    case 'sentiers-llm':
    case 'sentiers-reliable':
      paragraphStyle = 'margin: 0 0 18px 0; padding: 0; font-family: Helvetica, Arial, sans-serif; font-size: 16px; line-height: 1.6; color: #333;';
      break;
    default:
      paragraphStyle = 'margin: 0 0 16px 0; padding: 0; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.5; color: #333;';
  }
  
  // Wrap each paragraph in styled <p> tags
  return paragraphs
    .map(p => `<p style="${paragraphStyle}">${p.replace(/\n/g, ' ')}</p>`)
    .join('\n');
}

/**
 * Recursively processes an object to convert text fields to paragraphs
 * @param {any} obj - Object to process
 * @param {string[]} textFields - Array of field names to process
 * @param {string} template - Template name for styling context
 * @returns {any} Processed object
 */
function processTextFields(obj, textFields = ['intro', 'description', 'content', 'excerpt'], template = 'default') {
  if (!obj || typeof obj !== 'object') return obj;
  
  if (Array.isArray(obj)) {
    return obj.map(item => processTextFields(item, textFields, template));
  }
  
  const processed = { ...obj };
  
  for (const [key, value] of Object.entries(processed)) {
    if (textFields.includes(key) && typeof value === 'string') {
      // Apply paragraph processing to this field with template-specific styling
      processed[key] = convertToParagraphs(value, template);
    } else if (typeof value === 'object') {
      // Recursively process nested objects
      processed[key] = processTextFields(value, textFields, template);
    }
  }
  
  return processed;
}

function convertMarkdownToJson(inputPath, outputPath = 'data/newsletter.json', templateName = 'wirecutter') {
  try {
    // Read the markdown file
    const markdownContent = fs.readFileSync(inputPath, 'utf8');
    
    // Parse frontmatter
    const { data: frontmatter, content: markdownBody } = matter(markdownContent);
    
    // Convert markdown body to HTML if present (basic conversion)
    // For more complex conversion, you could use marked or another library
    const htmlContent = markdownBody
      .split('\n\n')
      .filter(paragraph => paragraph.trim())
      .map(paragraph => `<p>${paragraph.trim()}</p>`)
      .join('\n');
    
    // Check if template is specified in frontmatter
    const selectedTemplate = frontmatter.template || templateName;
    // The editor and build must resolve the same schema, including for a
    // copy with its own template identifier and inherited rendering rules.
    const renderer = templateOrigin(process.cwd(), selectedTemplate);
    const schemaPath = `templates/${selectedTemplate}/newsletter.schema.json`;
    
    // Build the base JSON structure
    const newsletterData = {
      $schema: fs.existsSync(schemaPath) ? '../' + schemaPath : "../newsletter.schema.json",
      template: selectedTemplate,
      title: frontmatter.title || "Newsletter"
    };

    // Add template-specific data structure
    if (renderer === 'wirecutter') {
      // Wirecutter template structure
      Object.assign(newsletterData, {
        preheader: frontmatter.preheader || frontmatter.hero?.deck || '',
        logo: {
          href: frontmatter.logo?.href || "https://example.com",
          src: frontmatter.logo?.src || "https://via.placeholder.com/200x50",
          alt: frontmatter.logo?.alt || "Logo"
        },
        hero: {
          title: frontmatter.hero?.title || "Default Hero Title",
          url: frontmatter.hero?.url || "https://example.com",
          image: {
            src: frontmatter.hero?.image?.src || "https://via.placeholder.com/600x300",
            alt: frontmatter.hero?.image?.alt || "Hero image"
          },
          deck: frontmatter.hero?.deck || "Default hero description",
          cta: {
            href: frontmatter.hero?.cta?.href || frontmatter.hero?.url || "https://example.com",
            label: frontmatter.hero?.cta?.label || "Read More →"
          }
        },
        feature: {
          title: frontmatter.feature?.title || "Featured Content",
          url: frontmatter.feature?.url || "https://example.com",
          image: {
            src: frontmatter.feature?.image?.src || "https://via.placeholder.com/300x200",
            alt: frontmatter.feature?.image?.alt || "Feature image"
          },
          html: frontmatter.feature?.html || htmlContent || "<p>Feature content goes here.</p>"
        },
        footer: {
          lockup: {
            src: frontmatter.footer?.lockup?.src || "https://via.placeholder.com/150x40",
            alt: frontmatter.footer?.lockup?.alt || "Footer logo"
          },
          legal: frontmatter.footer?.legal || "<p>You're receiving this email because you subscribed to our newsletter.</p>",
          links: {
            privacy: frontmatter.footer?.links?.privacy || "https://example.com/privacy",
            tos: frontmatter.footer?.links?.tos || "https://example.com/terms",
            contact: frontmatter.footer?.links?.contact || "https://example.com/contact"
          }
        }
      });
      
      // Add moreBlocks if they exist in frontmatter
      if (frontmatter.moreBlocks && Array.isArray(frontmatter.moreBlocks)) {
        newsletterData.moreBlocks = frontmatter.moreBlocks;
      }
      // Preserve explicit overrides from frontmatter (e.g. custom section styles file)
      if (frontmatter.sectionStylesFile) {
        newsletterData.sectionStylesFile = frontmatter.sectionStylesFile;
      }
    } else {
      // For other templates, copy frontmatter directly (excluding template and title)
      const { template, title, ...templateData } = frontmatter;
      Object.assign(newsletterData, templateData);
      
      // Add markdown content if it exists
      if (markdownBody && markdownBody.trim()) {
        newsletterData.markdownContent = htmlContent;
      }
    }
    
    // Apply paragraph processing to all text fields in the newsletter data
    // Note: 'text' is intentionally excluded as it's too generic (e.g., link text shouldn't be wrapped)
    const processedData = processTextFields(newsletterData, ['intro', 'description', 'content', 'excerpt'], renderer);
    
    // Ensure output directory exists
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Write JSON file
    fs.writeFileSync(outputPath, JSON.stringify(processedData, null, 2));
    
    console.log(`✅ Converted ${inputPath} → ${outputPath}`);
    console.log(`🎨 Template: "${selectedTemplate}"`);
    console.log(`📊 Newsletter: "${processedData.title}"`);
    if (processedData.hero) console.log(`🎯 Hero: "${processedData.hero.title}"`);
    if (processedData.feature) console.log(`⭐ Feature: "${processedData.feature.title}"`);
    
  } catch (error) {
    console.error('❌ Error converting markdown to JSON:', error.message);
    process.exit(1);
  }
}

// Command line usage
if (process.argv.length < 3) {
  console.log('Usage: node scripts/md_to_json.mjs <input.md> [output.json] [--template=templatename]');
  console.log('Example: node scripts/md_to_json.mjs content/2025-10-07.md data/newsletter.json --template=wirecutter');
  process.exit(1);
}

const inputPath = process.argv[2];
// Parse CLI args robustly: allow optional output path and --template= flag in any order
let outputPath;
let templateName = 'wirecutter';
for (let i = 3; i < process.argv.length; i++) {
  const arg = process.argv[i];
  if (!arg) continue;
  if (arg.startsWith('--template=')) {
    templateName = arg.split('=')[1];
    continue;
  }
  // If arg doesn't start with -, treat as output path (only the first one)
  if (!arg.startsWith('-') && !outputPath) {
    outputPath = arg;
    continue;
  }
}

// Default output: data/<template>.json so data files match their template names
if (!outputPath) outputPath = `data/${templateName}.json`;

convertMarkdownToJson(inputPath, outputPath, templateName);
