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
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AIChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIChatSidebar: React.FC<AIChatSidebarProps> = ({ isOpen, onClose }) => {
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

  const generateAIResponse = (userInput: string): { content: string; suggestions?: string[] } => {
    const input = userInput.toLowerCase();

    if (input.includes('test case') || input.includes('create test')) {
      return {
        content: "I'll help you create a test case! Here's a structured approach:\n\n**Test Case Template:**\n• **Test ID**: TC_001\n• **Test Name**: [Descriptive name]\n• **Objective**: [What you're testing]\n• **Preconditions**: [Setup requirements]\n• **Test Steps**: [Step-by-step actions]\n• **Expected Result**: [What should happen]\n• **Priority**: High/Medium/Low\n\nWould you like me to help you create a specific test case?",
        suggestions: [
          "Create login test case",
          "Create checkout test case",
          "Create search functionality test"
        ]
      };
    }

    if (input.includes('test result') || input.includes('show result') || input.includes('analyze')) {
      return {
        content: "I can help you analyze test results! Here's what I can do:\n\n**Test Results Analysis:**\n• **Pass Rate**: 85% (17/20 tests passed)\n• **Failed Tests**: 3 tests failed\n• **Execution Time**: 2.5 minutes\n• **Coverage**: 78% code coverage\n\n**Failed Test Summary:**\n1. TC_001 - Login with invalid credentials\n2. TC_015 - Checkout with expired card\n3. TC_020 - Search with special characters\n\nWould you like detailed analysis of any specific failure?",
        suggestions: [
          "Analyze failed test TC_001",
          "Show performance metrics",
          "Generate test report"
        ]
      };
    }

    if (input.includes('test data') || input.includes('generate data') || input.includes('data generation')) {
      return {
        content: "I can help you generate test data! Here are the available options:\n\n**Test Data Generation:**\n• **User Data**: Names, emails, addresses\n• **Product Data**: SKUs, prices, descriptions\n• **Order Data**: BOPIS, ship-to-home orders\n• **Payment Data**: Credit cards, billing info\n• **Inventory Data**: Stock levels, locations\n\n**Quick Actions:**\n• Generate 10 test users\n• Create 5 BOPIS orders\n• Generate product catalog\n\nWhat type of test data do you need?",
        suggestions: [
          "Generate 10 test users",
          "Create BOPIS orders",
          "Generate product data"
        ]
      };
    }

    if (input.includes('help') || input.includes('what can you do')) {
      return {
        content: "I'm your comprehensive QA Assistant! Here's what I can help you with:\n\n**🧪 Test Case Management**\n• Create structured test cases\n• Review and optimize existing tests\n• Suggest test scenarios\n\n**📊 Test Results & Analysis**\n• Analyze test execution results\n• Identify failure patterns\n• Generate test reports\n• Performance metrics analysis\n\n**🗄️ Test Data Generation**\n• Generate realistic test data\n• Create test users and orders\n• Mock API responses\n• Database seeding\n\n**🔧 Test Automation**\n• Suggest automation strategies\n• Help with test framework setup\n• Code review for test scripts\n\nWhat would you like to work on?",
        suggestions: [
          "Create a test case",
          "Analyze test results",
          "Generate test data",
          "Help with automation"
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div 
        className="flex-1 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="w-96 bg-gray-900 border-l border-gray-700 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">QA Assistant</h3>
              <p className="text-xs text-gray-400">AI-Powered Testing Helper</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className="flex flex-col">
                <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' 
                        ? 'bg-blue-600' 
                        : 'bg-gray-700'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-3 h-3 text-white" />
                      ) : (
                        <Bot className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <div className={`rounded-lg p-3 ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-100'
                    }`}>
                      <div className="text-sm whitespace-pre-line">
                        {message.content}
                      </div>
                      <div className={`text-xs mt-1 ${
                        message.type === 'user' ? 'text-blue-100' : 'text-gray-400'
                      }`}>
                        {formatTime(message.timestamp)}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Suggestions */}
                {message.suggestions && message.type === 'assistant' && (
                  <div className="flex flex-wrap gap-2 mt-2 ml-8">
                    {message.suggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-[80%]">
                  <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                      <span className="text-sm text-gray-400">Thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="p-4 border-t border-gray-700">
          <div className="flex space-x-2">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
              placeholder="Ask me anything about testing..."
              className="flex-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              disabled={isLoading}
            />
            <Button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Quick Actions */}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSendMessage("Create a test case")}
              className="text-xs bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <TestTube className="w-3 h-3 mr-1" />
              Test Case
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSendMessage("Show test results")}
              className="text-xs bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <BarChart3 className="w-3 h-3 mr-1" />
              Results
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSendMessage("Generate test data")}
              className="text-xs bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <Database className="w-3 h-3 mr-1" />
              Test Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatSidebar;
