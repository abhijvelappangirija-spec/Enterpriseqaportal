import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  X,
  Send,
  Bot,
  User,
  Loader2,
  MessageSquare,
  TestTube,
  BarChart3,
  Database,
  FileText,
  Play,
  Download,
  Settings,
  Minimize2,
  Maximize2,
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface GlobalAIAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
}

const GlobalAIAssistant: React.FC<GlobalAIAssistantProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your QA Assistant. I can help you with:\n\n• Creating test cases\n• Analyzing test results\n• Generating test data\n• Explaining test failures\n• Optimizing test strategies\n\nHow can I assist you today?",
      timestamp: new Date(),
      suggestions: [
        "Create a login test case",
        "Show me test results",
        "Generate test data for orders",
        "Help with test automation"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateAIResponse(content.trim());
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response.content,
        timestamp: new Date(),
        suggestions: response.suggestions,
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string) => {
    const input = userInput.toLowerCase();

    if (input.includes('test case') || input.includes('create test')) {
      return {
        content: "I'll help you create a test case! Here's a structured approach:\n\n**Test Case Template:**\n• **Test ID**: TC_001\n• **Test Name**: [Descriptive name]\n• **Objective**: [What you're testing]\n• **Preconditions**: [Setup requirements]\n• **Test Steps**: [Step-by-step actions]\n• **Expected Result**: [What should happen]\n• **Priority**: High/Medium/Low\n\nWould you like me to help you create a specific test case?",
        suggestions: [
          "Create login test case",
          "Create checkout test case",
          "Create search test case"
        ]
      };
    }

    if (input.includes('test result') || input.includes('show result')) {
      return {
        content: "Here are your recent test results:\n\n**Latest Test Run Summary:**\n• **Total Tests**: 156\n• **Passed**: 142 (91%)\n• **Failed**: 12 (8%)\n• **Skipped**: 2 (1%)\n\n**Top Failing Tests:**\n1. User Login Flow (3 failures)\n2. Checkout Process (2 failures)\n3. Search Functionality (1 failure)\n\nWould you like me to analyze any specific failures?",
        suggestions: [
          "Analyze login failures",
          "Show detailed results",
          "Compare with previous runs"
        ]
      };
    }

    if (input.includes('test data') || input.includes('generate data')) {
      return {
        content: "I can help you generate test data! Here are some options:\n\n**Available Data Types:**\n• User accounts (with different roles)\n• Product catalogs\n• Order data\n• Payment information\n• Search queries\n\n**Data Generation Options:**\n• Random data\n• Specific scenarios\n• Edge cases\n• Bulk data sets\n\nWhat type of test data do you need?",
        suggestions: [
          "Generate user accounts",
          "Create product data",
          "Generate order scenarios"
        ]
      };
    }

    if (input.includes('automation') || input.includes('automate')) {
      return {
        content: "Let's discuss test automation strategies!\n\n**Automation Best Practices:**\n• Start with stable, high-value tests\n• Use Page Object Model pattern\n• Implement proper waits and synchronization\n• Maintain test data independence\n• Regular maintenance and updates\n\n**Recommended Tools:**\n• Selenium WebDriver\n• Playwright\n• Cypress\n• TestNG/JUnit\n\nWhat specific automation challenge are you facing?",
        suggestions: [
          "Help with Selenium setup",
          "Page Object Model guidance",
          "Test data management"
        ]
      };
    }

    // Default response
    return {
      content: "I understand you're asking about: \"" + userInput + "\"\n\nI can help you with test case creation, test results analysis, test data generation, and test automation strategies. Could you be more specific about what you'd like assistance with?",
      suggestions: [
        "Create a test case",
        "Show test results",
        "Generate test data",
        "Help with automation"
      ]
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    handleSendMessage(suggestion);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={onToggle}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-200"
          title="Open AI Assistant"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`bg-gray-900 border-gray-700 shadow-2xl transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`}>
        <CardContent className="p-0 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-blue-400" />
              <h3 className="text-white font-semibold">AI Assistant</h3>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-gray-400 hover:text-white hover:bg-gray-700 h-8 w-8 p-0"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                className="text-gray-400 hover:text-white hover:bg-gray-700 h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.type === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-800 text-gray-100'
                        }`}
                      >
                        <div className="flex items-start space-x-2">
                          {message.type === 'assistant' && (
                            <Bot className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                          )}
                          {message.type === 'user' && (
                            <User className="h-4 w-4 text-blue-200 mt-0.5 flex-shrink-0" />
                          )}
                          <div className="flex-1">
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                        
                        {/* Suggestions */}
                        {message.suggestions && message.suggestions.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="text-xs bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 w-full justify-start"
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-800 text-gray-100 rounded-lg p-3 max-w-[80%]">
                        <div className="flex items-center space-x-2">
                          <Bot className="h-4 w-4 text-blue-400" />
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="text-sm">Thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="p-4 border-t border-gray-700 bg-gray-800">
                <div className="flex space-x-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything about testing..."
                    className="flex-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={!inputValue.trim() || isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Quick Actions */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendMessage("Create a test case")}
                    className="text-xs bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
                  >
                    <TestTube className="w-3 h-3 mr-1" />
                    Test Case
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendMessage("Show test results")}
                    className="text-xs bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
                  >
                    <BarChart3 className="w-3 h-3 mr-1" />
                    Results
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendMessage("Generate test data")}
                    className="text-xs bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
                  >
                    <Database className="w-3 h-3 mr-1" />
                    Test Data
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default GlobalAIAssistant;
