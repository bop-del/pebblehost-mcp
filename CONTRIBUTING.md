# Contributing to Pebblehost MCP

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Pebblehost account with API access

### Initial Setup

1. Fork and clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/pebblehost-mcp.git
cd pebblehost-mcp
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file for testing:
```bash
PEBBLEHOST_API_KEY=your_test_api_key
PEBBLEHOST_EMAIL=your_test_email
```

4. Build the project:
```bash
npm run build
```

5. Run tests:
```bash
npm test
```

## Project Structure

```
pebblehost-mcp/
├── src/
│   ├── index.ts           # MCP server implementation
│   ├── pebblehost-client.ts  # API client
│   └── types.ts           # TypeScript type definitions
├── test/
│   ├── pebblehost-client.test.ts
│   └── index.test.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Key Files

- **src/index.ts**: Main MCP server entry point, tool definitions, request handlers
- **src/pebblehost-client.ts**: Pebblehost API client with all API methods
- **src/types.ts**: TypeScript interfaces for servers, backups, analytics, etc.
- **test/**: Unit tests using Vitest

## Adding New Tools

### 1. Add API Method

First, add the API method to `pebblehost-client.ts`:

```typescript
async yourNewMethod(params: YourParams): Promise<YourResponse> {
  const response = await this.makeRequest<YourResponse>(
    '/your/endpoint',
    {
      method: 'POST',
      body: JSON.stringify(params)
    }
  );
  return response;
}
```

### 2. Define Tool Schema

Add the tool definition in `src/index.ts`:

```typescript
{
  name: "pebblehost_your_tool",
  description: "Clear description of what it does",
  inputSchema: {
    type: "object",
    properties: {
      param1: {
        type: "string",
        description: "Description of param1"
      }
    },
    required: ["param1"]
  }
}
```

### 3. Implement Handler

Add the handler logic in the `CallToolRequestSchema` handler:

```typescript
case "pebblehost_your_tool": {
  const { param1 } = args;
  const result = await client.yourNewMethod({ param1 });
  return {
    content: [{
      type: "text",
      text: JSON.stringify(result, null, 2)
    }]
  };
}
```

### 4. Add Tests

Create tests in `test/pebblehost-client.test.ts`:

```typescript
describe('yourNewMethod', () => {
  it('should make correct API call', async () => {
    const mockResponse = { /* ... */ };
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    });

    const result = await client.yourNewMethod({ param1: 'test' });
    expect(result).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/your/endpoint'),
      expect.any(Object)
    );
  });
});
```

### 5. Update Documentation

Add the new tool to README.md with usage example.

## Testing

We use Vitest for testing. Run tests with:

```bash
npm test           # Run all tests
npm test -- --watch  # Watch mode
npm test -- --coverage  # Coverage report
```

### Writing Tests

- Test API client methods in `test/pebblehost-client.test.ts`
- Mock fetch calls using `vi.fn()`
- Test error handling (network errors, API errors)
- Test edge cases (empty responses, invalid inputs)

Example test pattern:

```typescript
describe('methodName', () => {
  it('should handle success case', async () => {
    // Setup mock
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: 'success' })
    });

    // Execute
    const result = await client.methodName();

    // Assert
    expect(result).toEqual({ data: 'success' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should handle error case', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ error: 'Bad request' })
    });

    await expect(client.methodName()).rejects.toThrow();
  });
});
```

## Code Style

- Use TypeScript strict mode
- Follow existing code formatting (run `npm run format` if configured)
- Use async/await for asynchronous operations
- Add JSDoc comments for public methods
- Keep functions focused and testable
- Use descriptive variable names

## Pull Request Guidelines

### Before Submitting

1. Run tests: `npm test`
2. Build successfully: `npm run build`
3. Update README.md if adding new tools
4. Add tests for new functionality
5. Ensure TypeScript types are correct

### PR Process

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes with clear, atomic commits
3. Write descriptive commit messages:
   - `feat: add server backup tool`
   - `fix: handle API timeout errors`
   - `docs: update installation instructions`
   - `test: add coverage for analytics API`
4. Push to your fork
5. Open a PR with:
   - Clear title describing the change
   - Description of what changed and why
   - Link to any related issues
   - Screenshots/examples if applicable

### PR Review Criteria

- All tests pass
- Code follows existing style
- New features have tests
- Documentation is updated
- No breaking changes (or clearly marked)
- TypeScript compiles without errors

## Architecture Notes

### MCP Protocol

This server implements the Model Context Protocol (MCP):

- **Tools**: Server capabilities exposed to Claude
- **Prompts**: Not currently used
- **Resources**: Not currently used

### Error Handling

- API errors are thrown with descriptive messages
- Network errors are caught and re-thrown
- All errors include context (endpoint, status code, error message)

### API Client Design

The `PebblehostClient` class:

- Centralizes API communication
- Handles authentication (API key in headers)
- Provides typed responses
- Uses fetch API for HTTP requests
- Implements error handling

## Questions?

- Open an issue for bugs or feature requests
- Tag issues with appropriate labels (bug, enhancement, question)
- Be respectful and constructive

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
