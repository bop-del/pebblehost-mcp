# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-15

### Added
- Initial public release
- 12 MCP tools for Minecraft server management
- Server status and resource monitoring (`get_server_status`, `get_server_info`)
- Power control operations (`power_action`: start/stop/restart/kill)
- File management (`list_files`, `read_file`, `write_file`, `delete_file`, `rename_file`)
- Directory operations (`create_directory`)
- Console command execution (`send_command`)
- Backup management (`list_backups`, `create_backup`)
- Console log retrieval (`get_console_log`)
- Claude Desktop integration via MCP protocol
- Comprehensive English documentation with bilingual examples
- MIT License

### Security
- Environment variable-based configuration
- No hardcoded credentials
- Bearer token authentication with Pterodactyl API
- Secure credential management guide
