
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Users, Smartphone, Monitor, Send, Bot, Settings } from 'lucide-react';

const BotIntegration = () => {
  const [activeTab, setActiveTab] = useState('teams');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'bot', message: 'Hello! I\'m your AI assistant. How can I help you today?', time: '10:30 AM' },
    { id: 2, sender: 'user', message: 'Can you help me process this invoice?', time: '10:31 AM' },
    { id: 3, sender: 'bot', message: 'I\'d be happy to help you process an invoice. Please upload the document and I\'ll extract the key information for you.', time: '10:31 AM' }
  ]);

  const integrationPlatforms = [
    {
      id: 'teams',
      name: 'Microsoft Teams',
      icon: Users,
      description: 'Deploy bots directly in Teams channels and chats',
      status: 'Active',
      deployments: 15,
      users: 1247
    },
    {
      id: 'powerapps',
      name: 'Power Apps',
      icon: Smartphone,
      description: 'Embed conversational AI in custom applications',
      status: 'Active',
      deployments: 8,
      users: 532
    },
    {
      id: 'sharepoint',
      name: 'SharePoint',
      icon: Monitor,
      description: 'Add AI assistance to SharePoint sites',
      status: 'Testing',
      deployments: 3,
      users: 89
    }
  ];

  const botTemplates = [
    {
      name: 'Customer Support Bot',
      description: 'Handle customer inquiries and support tickets',
      category: 'Support',
      uses: 245
    },
    {
      name: 'HR Assistant',
      description: 'Manage employee requests and HR processes',
      category: 'HR',
      uses: 156
    },
    {
      name: 'IT Helpdesk Bot',
      description: 'Technical support and troubleshooting',
      category: 'IT',
      uses: 189
    },
    {
      name: 'Sales Assistant',
      description: 'Lead qualification and sales support',
      category: 'Sales',
      uses: 132
    }
  ];

  const deployedBots = [
    {
      name: 'Customer Service Bot',
      platform: 'Teams',
      status: 'Active',
      conversations: 1247,
      satisfaction: 94
    },
    {
      name: 'HR Assistant',
      platform: 'Power Apps',
      status: 'Active',
      conversations: 532,
      satisfaction: 89
    },
    {
      name: 'Document Helper',
      platform: 'SharePoint',
      status: 'Testing',
      conversations: 89,
      satisfaction: 92
    }
  ];

  const handleSendMessage = () => {
    const newMessage = {
      id: chatMessages.length + 1,
      sender: 'user' as const,
      message: 'This is a demo message',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, newMessage]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bot Integration</h1>
          <p className="text-gray-600">Embed Copilot Studio bots in Power Apps and Teams</p>
        </div>

        {/* Integration Platforms */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {integrationPlatforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <Card 
                key={platform.id}
                className={`cursor-pointer transition-colors ${
                  activeTab === platform.id ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-300'
                }`}
                onClick={() => setActiveTab(platform.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon className="w-6 h-6 text-blue-600" />
                    <h3 className="font-medium">{platform.name}</h3>
                    <Badge variant={platform.status === 'Active' ? 'default' : 'secondary'}>
                      {platform.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{platform.description}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-500">Deployments</span>
                      <p className="font-medium">{platform.deployments}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Users</span>
                      <p className="font-medium">{platform.users.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Bot Templates */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot size={20} />
                  <span>Bot Templates</span>
                </CardTitle>
                <CardDescription>
                  Pre-built bot blueprints for common scenarios
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {botTemplates.map((template) => (
                  <div key={template.name} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{template.name}</h4>
                      <Badge variant="outline">{template.category}</Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{template.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{template.uses} uses</span>
                      <Button size="sm" variant="outline">Deploy</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface Demo */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare size={20} />
                  <span>Chat Interface</span>
                </CardTitle>
                <CardDescription>
                  Live bot interaction preview
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-50 rounded-lg p-4 mb-4 overflow-y-auto">
                  <div className="space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs p-3 rounded-lg ${
                          msg.sender === 'user' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-white border'
                        }`}>
                          <p className="text-sm">{msg.message}</p>
                          <p className={`text-xs mt-1 ${
                            msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    placeholder="Type your message..." 
                    className="flex-1 p-2 border rounded-md text-sm"
                  />
                  <Button size="sm" onClick={handleSendMessage}>
                    <Send size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Deployed Bots */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Deployed Bots</CardTitle>
                <CardDescription>
                  Active bot deployments and performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {deployedBots.map((bot) => (
                  <div key={bot.name} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{bot.name}</h4>
                      <Badge variant={bot.status === 'Active' ? 'default' : 'secondary'}>
                        {bot.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{bot.platform}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">Conversations</span>
                        <p className="font-medium">{bot.conversations.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Satisfaction</span>
                        <p className="font-medium">{bot.satisfaction}%</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2">
                      <Settings size={14} className="mr-1" />
                      Configure
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Integration Code Example */}
        <Card>
          <CardHeader>
            <CardTitle>Integration Code</CardTitle>
            <CardDescription>
              Sample code for embedding bots in {integrationPlatforms.find(p => p.id === activeTab)?.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
              {activeTab === 'teams' && (
                <pre>{`// Teams Bot Integration
const bot = new TeamsBot({
  appId: 'your-app-id',
  appPassword: 'your-app-password',
  endpoint: 'https://your-bot-endpoint.com'
});

// Handle incoming messages
bot.onMessage(async (context) => {
  await context.sendActivity('Hello from Copilot Studio!');
});`}</pre>
              )}
              {activeTab === 'powerapps' && (
                <pre>{`// Power Apps Bot Control
<BotFramework
  BotId="your-bot-id"
  DirectLineSecret="your-secret"
  UserId="current-user-id"
  Locale="en-US"
  StyleOptions={{
    backgroundColor: '#f5f5f5',
    primaryColor: '#0078d4'
  }}
/>`}</pre>
              )}
              {activeTab === 'sharepoint' && (
                <pre>{`// SharePoint Web Part Integration
import { CopilotStudioBot } from '@microsoft/copilot-studio';

const botWebPart = new CopilotStudioBot({
  botId: 'your-bot-id',
  tenantId: 'your-tenant-id',
  containerId: 'bot-container'
});

botWebPart.render();`}</pre>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BotIntegration;
