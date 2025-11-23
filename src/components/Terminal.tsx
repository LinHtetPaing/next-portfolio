"use client";

import React, { useState, useRef, useEffect } from "react";
import { TerminalLayout } from "./TerminalLayout";
import { CommandOutput } from "./CommandOutput";
import { commands } from "@/lib/data";

interface HistoryItem {
          command: string;
          output: React.ReactNode;
}

export function Terminal() {
          const [input, setInput] = useState("");
          const [history, setHistory] = useState<HistoryItem[]>([]);
          const inputRef = useRef<HTMLInputElement>(null);
          const bottomRef = useRef<HTMLDivElement>(null);

          // Auto-scroll to bottom
          useEffect(() => {
                    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
          }, [history]);

          // Focus input on click
          const handleContainerClick = () => {
                    inputRef.current?.focus();
          };

          const handleCommand = (e: React.FormEvent) => {
                    e.preventDefault();
                    const cmd = input.trim().toLowerCase();

                    if (!cmd) return;

                    if (cmd === "clear") {
                              setHistory([]);
                              setInput("");
                              return;
                    }

                    const newHistory = [
                              ...history,
                              {
                                        command: cmd,
                                        output: <CommandOutput command={cmd} />,
                              },
                    ];

                    setHistory(newHistory);
                    setInput("");
          };

          // Initial welcome message
          useEffect(() => {
                    setHistory([
                              {
                                        command: "welcome",
                                        output: (
                                                  <div className="mb-4">
                                                            <p className="text-gray-300">Welcome to my interactive portfolio v1.0.0</p>
                                                            <p className="text-gray-300">Type <span className="text-green-400">help</span> to see available commands.</p>
                                                  </div>
                                        ),
                              },
                    ]);
          }, []);

          return (
                    <TerminalLayout>
                              <div className="min-h-full" onClick={handleContainerClick}>
                                        {history.map((item, index) => (
                                                  <div key={index} className="mb-4">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                      <span className="text-green-400 font-bold">➜</span>
                                                                      <span className="text-cyan-400">~</span>
                                                                      <span className="text-gray-300">{item.command}</span>
                                                            </div>
                                                            <div className="pl-4">{item.output}</div>
                                                  </div>
                                        ))}

                                        <form onSubmit={handleCommand} className="flex items-center gap-2">
                                                  <span className="text-green-400 font-bold">➜</span>
                                                  <span className="text-cyan-400">~</span>
                                                  <input
                                                            ref={inputRef}
                                                            type="text"
                                                            value={input}
                                                            onChange={(e) => setInput(e.target.value)}
                                                            className="flex-1 bg-transparent border-none outline-none text-gray-300 font-mono caret-gray-300"
                                                            autoFocus
                                                            spellCheck={false}
                                                            autoComplete="off"
                                                  />
                                        </form>
                                        <div ref={bottomRef} />
                              </div>
                    </TerminalLayout>
          );
}
