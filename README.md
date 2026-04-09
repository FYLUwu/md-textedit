# md-textedit
⏺ Running. Here's what was set up:

  ~/Library/LaunchAgents/com.ledger.expense-tracker.plist — a launchd service
  that:
  - Starts automatically on login
  - Restarts automatically if it crashes (KeepAlive)
  - Logs output to server.log in your project folder

  Access the app: http://localhost:3000

  You can bookmark that URL in your browser — it'll always be available when
  you're logged in.

  Useful commands:
  # Stop the server
  launchctl unload ~/Library/LaunchAgents/com.ledger.expense-tracker.plist

  # Start it again
  launchctl load ~/Library/LaunchAgents/com.ledger.expense-tracker.plist

  # Check logs
  tail -f ~/repos/md-textedit/server.log