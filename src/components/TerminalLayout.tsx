"use client";

import React from "react";

interface TerminalLayoutProps {
          children: React.ReactNode;
}

export function TerminalLayout({ children }: TerminalLayoutProps) {
          return (
                    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center p-4 font-mono">
                              <div className="w-full max-w-4xl bg-[#0d1117] rounded-lg shadow-2xl border border-gray-800 overflow-hidden flex flex-col h-[80vh]">
                                        {/* Window Title Bar */}
                                        <div className="bg-[#161b22] px-4 py-2 flex items-center gap-2 border-b border-gray-800 shrink-0">
                                                  <div className="flex gap-2">
                                                            <div className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 transition-colors" />
                                                            <div className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 transition-colors" />
                                                            <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 transition-colors" />
                                                  </div>
                                                  <div className="flex-1 text-center text-gray-400 text-sm font-medium">
                                                            linhtetpaing@portfolio: ~
                                                  </div>
                                        </div>

                                        {/* Terminal Content Area */}
                                        <div className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                                                  {children}
                                        </div>
                              </div>
                    </div>
          );
}
