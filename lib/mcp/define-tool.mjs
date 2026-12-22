// Validate MCP arguments before dispatch and return failures to the client
// as structured tool errors. Only handlers decide whether to persist changes.
import Ajv from 'ajv';

const validator = new Ajv({ allErrors: true });

export function tool(name, description, properties, required, run) {
  // The low-level MCP server advertises input schemas but dispatches raw
  // arguments. Reject typos before a write-through tool can touch a file.
  const inputSchema = { type: 'object', additionalProperties: false, properties, required };
  const validate = validator.compile(inputSchema);
  return {
    definition: { name, description, inputSchema },
    handler: async args => {
      try {
        if (!validate(args)) throw new Error(validator.errorsText(validate.errors));
        const result = run(args);
        return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
      } catch (error) {
        return { isError: true, content: [{ type: 'text', text: JSON.stringify({
          success: false, errors: [error.message], warnings: [],
        }) }] };
      }
    },
  };
}
