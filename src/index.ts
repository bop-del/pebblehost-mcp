#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";

// Configuration from environment
const PANEL_URL = process.env.PEBBLEHOST_PANEL_URL || "https://panel.pebblehost.com";
const API_KEY = process.env.PEBBLEHOST_API_KEY;
const SERVER_ID = process.env.PEBBLEHOST_SERVER_ID;

if (!API_KEY) {
  console.error("PEBBLEHOST_API_KEY environment variable is required");
  process.exit(1);
}

if (!SERVER_ID) {
  console.error("PEBBLEHOST_SERVER_ID environment variable is required");
  process.exit(1);
}

// API helper
async function apiRequest(
  endpoint: string,
  method: string = "GET",
  body?: any
): Promise<any> {
  const url = `${PANEL_URL}/api/client/servers/${SERVER_ID}${endpoint}`;
  
  const headers: Record<string, string> = {
    "Authorization": `Bearer ${API_KEY}`,
    "Accept": "Application/vnd.pterodactyl.v1+json",
    "Content-Type": "application/json",
  };

  const options: RequestInit = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API error ${response.status}: ${errorText}`);
  }

  // Some endpoints return empty response
  const text = await response.text();
  return text ? JSON.parse(text) : {};
}

// Tool definitions
const tools: Tool[] = [
  {
    name: "get_server_status",
    description: "Get current server status, resource usage, and player count",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "get_console_log",
    description: "Get the last N lines from the server console log",
    inputSchema: {
      type: "object",
      properties: {
        lines: {
          type: "number",
          description: "Number of lines to retrieve (default: 100)",
          default: 100,
        },
      },
      required: [],
    },
  },
  {
    name: "send_command",
    description: "Send a command to the Minecraft server console (e.g., 'say Hello', 'whitelist add Player', 'kick Player')",
    inputSchema: {
      type: "object",
      properties: {
        command: {
          type: "string",
          description: "The command to send (without leading /)",
        },
      },
      required: ["command"],
    },
  },
  {
    name: "power_action",
    description: "Control server power state: start, stop, restart, or kill",
    inputSchema: {
      type: "object",
      properties: {
        action: {
          type: "string",
          enum: ["start", "stop", "restart", "kill"],
          description: "Power action to perform",
        },
      },
      required: ["action"],
    },
  },
  {
    name: "list_files",
    description: "List files and directories in a given path on the server",
    inputSchema: {
      type: "object",
      properties: {
        directory: {
          type: "string",
          description: "Directory path to list (default: /)",
          default: "/",
        },
      },
      required: [],
    },
  },
  {
    name: "read_file",
    description: "Read the contents of a file from the server (config files, logs, etc.)",
    inputSchema: {
      type: "object",
      properties: {
        file: {
          type: "string",
          description: "Path to the file (e.g., 'server.properties', 'plugins/Essentials/config.yml')",
        },
      },
      required: ["file"],
    },
  },
  {
    name: "write_file",
    description: "Write content to a file on the server (create or overwrite)",
    inputSchema: {
      type: "object",
      properties: {
        file: {
          type: "string",
          description: "Path to the file",
        },
        content: {
          type: "string",
          description: "Content to write to the file",
        },
      },
      required: ["file", "content"],
    },
  },
  {
    name: "delete_file",
    description: "Delete a file or directory from the server",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Path to delete",
        },
      },
      required: ["path"],
    },
  },
  {
    name: "create_directory",
    description: "Create a new directory on the server",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Parent directory path",
        },
        name: {
          type: "string",
          description: "Name of the new directory",
        },
      },
      required: ["path", "name"],
    },
  },
  {
    name: "rename_file",
    description: "Rename a file or directory",
    inputSchema: {
      type: "object",
      properties: {
        from: {
          type: "string",
          description: "Current path/name",
        },
        to: {
          type: "string",
          description: "New path/name",
        },
      },
      required: ["from", "to"],
    },
  },
  {
    name: "list_backups",
    description: "List all available server backups",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "create_backup",
    description: "Create a new server backup",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Optional backup name",
        },
      },
      required: [],
    },
  },
  {
    name: "get_server_info",
    description: "Get detailed server information including limits, allocations, and feature flags",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
];

// Tool implementations
async function handleTool(name: string, args: any): Promise<string> {
  switch (name) {
    case "get_server_status": {
      const resources = await apiRequest("/resources");
      const status = resources.attributes?.current_state || "unknown";
      const cpu = resources.attributes?.resources?.cpu_absolute || 0;
      const memory = resources.attributes?.resources?.memory_bytes || 0;
      const memoryMB = Math.round(memory / 1024 / 1024);
      const disk = resources.attributes?.resources?.disk_bytes || 0;
      const diskMB = Math.round(disk / 1024 / 1024);
      const uptime = resources.attributes?.resources?.uptime || 0;
      
      return `Server Status: ${status}
CPU Usage: ${cpu.toFixed(1)}%
Memory: ${memoryMB} MB
Disk: ${diskMB} MB
Uptime: ${Math.round(uptime / 1000)} seconds`;
    }

    case "get_console_log": {
      // Pterodactyl doesn't have a direct log endpoint via REST API
      // The console is accessed via WebSocket
      // We'll use the activity logs as a fallback
      return `Note: Full console logs require WebSocket connection.
For real-time logs, use the Pebblehost panel console.
To see recent server activity, check the 'logs/' directory with list_files and read_file.`;
    }

    case "send_command": {
      const { command } = args;
      await apiRequest("/command", "POST", { command });
      return `Command sent: ${command}`;
    }

    case "power_action": {
      const { action } = args;
      await apiRequest("/power", "POST", { signal: action });
      return `Power action '${action}' sent successfully`;
    }

    case "list_files": {
      const directory = args.directory || "/";
      const encodedDir = encodeURIComponent(directory);
      const result = await apiRequest(`/files/list?directory=${encodedDir}`);
      
      const files = result.data || [];
      if (files.length === 0) {
        return `Directory '${directory}' is empty or does not exist`;
      }
      
      const listing = files.map((f: any) => {
        const attr = f.attributes;
        const type = attr.is_file ? "FILE" : "DIR ";
        const size = attr.is_file ? `${Math.round(attr.size / 1024)} KB` : "-";
        let modified = "-";
        try {
          if (attr.modified_at) {
            modified = new Date(attr.modified_at).toISOString().split("T")[0];
          }
        } catch (e) {
          // ignore date parsing errors
        }
        return `${type}  ${attr.name.padEnd(40)} ${size.padStart(10)}  ${modified}`;
      });
      
      return `Contents of ${directory}:\n\n${listing.join("\n")}`;
    }

    case "read_file": {
      const { file } = args;
      const encodedFile = encodeURIComponent(file);
      const url = `${PANEL_URL}/api/client/servers/${SERVER_ID}/files/contents?file=${encodedFile}`;
      
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Accept": "Application/vnd.pterodactyl.v1+json",
        },
      });
      
      if (!response.ok) {
        throw new Error(`Failed to read file: ${response.status}`);
      }
      
      return await response.text();
    }

    case "write_file": {
      const { file, content } = args;
      const encodedFile = encodeURIComponent(file);
      
      // Pterodactyl uses a different endpoint for writing
      const url = `${PANEL_URL}/api/client/servers/${SERVER_ID}/files/write?file=${encodedFile}`;
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Accept": "Application/vnd.pterodactyl.v1+json",
          "Content-Type": "text/plain",
        },
        body: content,
      });
      
      if (!response.ok) {
        throw new Error(`Failed to write file: ${response.status}`);
      }
      
      return `File '${file}' written successfully`;
    }

    case "delete_file": {
      const { path } = args;
      await apiRequest("/files/delete", "POST", {
        root: "/",
        files: [path],
      });
      return `Deleted: ${path}`;
    }

    case "create_directory": {
      const { path, name } = args;
      await apiRequest("/files/create-folder", "POST", {
        root: path,
        name: name,
      });
      return `Created directory: ${path}/${name}`;
    }

    case "rename_file": {
      const { from, to } = args;
      await apiRequest("/files/rename", "PUT", {
        root: "/",
        files: [{ from, to }],
      });
      return `Renamed '${from}' to '${to}'`;
    }

    case "list_backups": {
      const result = await apiRequest("/backups");
      const backups = result.data || [];
      
      if (backups.length === 0) {
        return "No backups found";
      }
      
      const listing = backups.map((b: any) => {
        const attr = b.attributes;
        const size = Math.round(attr.bytes / 1024 / 1024);
        const created = new Date(attr.created_at).toISOString();
        const status = attr.is_successful ? "✓" : "✗";
        return `${status} ${attr.name || attr.uuid}  ${size} MB  ${created}`;
      });
      
      return `Backups:\n\n${listing.join("\n")}`;
    }

    case "create_backup": {
      const { name } = args;
      const result = await apiRequest("/backups", "POST", {
        name: name || undefined,
      });
      return `Backup creation started: ${result.attributes?.uuid || "pending"}`;
    }

    case "get_server_info": {
      const result = await apiRequest("");
      const attr = result.attributes;
      
      return `Server: ${attr.name}
UUID: ${attr.uuid}
Node: ${attr.node}
Is Suspended: ${attr.is_suspended}
Is Installing: ${attr.is_installing}

Limits:
  Memory: ${attr.limits?.memory} MB
  Disk: ${attr.limits?.disk} MB
  CPU: ${attr.limits?.cpu}%

Feature Limits:
  Databases: ${attr.feature_limits?.databases}
  Allocations: ${attr.feature_limits?.allocations}
  Backups: ${attr.feature_limits?.backups}`;
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// Create and run the server
const server = new Server(
  {
    name: "pebblehost-minecraft",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools,
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  try {
    const result = await handleTool(name, args || {});
    return {
      content: [{ type: "text", text: result }],
    };
  } catch (error: any) {
    return {
      content: [{ type: "text", text: `Error: ${error.message}` }],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Pebblehost MCP Server running");
}

main().catch(console.error);
