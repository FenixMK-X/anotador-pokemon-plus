const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const errorBoundaryCode = `
import React, { Component } from 'react';

class ArenaErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{position:'absolute', inset:0, zIndex:9999, backgroundColor:'black', color:'red', padding:'2rem', overflow:'auto', fontFamily:'monospace'}}>
          <h2 style={{fontSize:'1.5rem', fontWeight:'bold', marginBottom:'1rem'}}>CRASH EN BATTLE ARENA</h2>
          <p style={{marginBottom:'1rem'}}>{this.state.error?.toString()}</p>
        </div>
      );
    }
    return this.props.children;
  }
}
`;

// Insert after imports
if (!code.includes('class ArenaErrorBoundary')) {
    code = code.replace("import { motion, AnimatePresence } from 'framer-motion';", "import { motion, AnimatePresence } from 'framer-motion';\n" + errorBoundaryCode);

    // Add opening tag
    code = code.replace("<>\n            {(() => {", "<ArenaErrorBoundary>\n<>\n            {(() => {");
    // Add closing tag
    code = code.replace("})()}\n          </>", "})()}\n          </>\n</ArenaErrorBoundary>");

    fs.writeFileSync('src/pages/CombatPage.tsx', code);
    console.log("ErrorBoundary injected");
}
