export const studies: Record<string, [string, string, string]> = {
  'Agent Invoice': [
    'Analyze → Invoice → Verify',
    'A buyer needs a single report without starting a subscription.',
    'Binance MCP supplies market data. Express returns an x402 invoice and checks the USDC transfer with Ethers.js before releasing the report.',
  ],
  'AI Context Capsule': [
    'Capture → Condense → Reuse',
    'Moving a conversation between assistants usually means copying the full transcript or explaining earlier decisions again.',
    'I built a Manifest V3 extension that saves selected messages in Chrome storage. Users can insert the original text into another chat or ask a model for a shorter version.',
  ],
  DevSnapshot: [
    'Select → Archive → Verify',
    'A large refactor can overwrite work that has yet to be committed.',
    'I built a Windows utility that copies a project in the background, creates a timestamped ZIP and checks the archive. The user can open the backup folder directly from the app.',
  ],
  'Claude Limit Guard': [
    'Read usage → Display limits → Refresh',
    'Checking remaining usage interrupts a conversation.',
    'I integrated session and weekly usage bars into Claude’s chat interface. Each bar shows its own reset time so users can tell which limit applies.',
  ],
};
