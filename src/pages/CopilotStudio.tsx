
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Database, FileText, MessageSquare, Settings, Users } from 'lucide-react';

const CopilotStudio = () => {
  const [selectedAgent, setSelectedAgent] = useState('customer-service');

  const agents = [
    {
      id: 'customer-service',
      name: 'Customer Service Agent',
      description: 'Handles customer inquiries and support tickets',
      status: 'Active',
      connections: ['SharePoint', 'Teams', 'Outlook'],
      queries: 1247
    },
    {
      id: 'hr-assistant',
      name: 'HR Assistant',
      description: 'Manages employee requests and HR processes',
      status: 'Training',
      connections: ['OneDrive', 'Teams', 'Dataverse'],
      queries: 523
    },
    {
      id: 'sales-copilot',
      name: 'Sales Copilot',
      description: 'Assists with sales processes and lead management',
      status: 'Active',
      connections: ['SharePoint', 'Outlook', 'Dataverse'],
      queries: 892
    }
  ];

  const knowledgeSources = [
    { name: 'SharePoint Sites', documents: 2847, status: 'Synced' },
    { name: 'OneDrive Files', documents: 1523, status: 'Syncing' },
    { name: 'Teams Conversations', documents: 956, status: 'Synced' },
    { name: 'Outlook Emails', documents: 3421, status: 'Synced' },
    { name: 'Dataverse Tables', documents: 1204, status: 'Synced' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Copilot Studio</h1>
          <p className="text-gray-600">Build and manage AI agents with integrated knowledge sources</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Agents List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot size={20} />
                  <span>AI Agents</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {agents.map((agent) => (
                  <div
                    key={agent.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedAgent === agent.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedAgent(agent.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-sm">{agent.name}</h3>
                      <Badge variant={agent.status === 'Active' ? 'default' : 'secondary'}>
                        {agent.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{agent.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">{agent.queries} queries</span>
                      <span className="text-gray-500">{agent.connections.length} sources</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Agent Details */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Agent Configuration</CardTitle>
                <CardDescription>
                  Configure your AI agent's capabilities and knowledge sources
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Agent Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Agent Name</label>
                      <input 
                        type="text" 
                        value={agents.find(a => a.id === selectedAgent)?.name || ''} 
                        className="w-full p-2 border rounded-md"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Status</label>
                      <select className="w-full p-2 border rounded-md">
                        <option>Active</option>
                        <option>Training</option>
                        <option>Inactive</option>
                      </select>
                    </div>
                  </div>

                  {/* Capabilities */}
                  <div>
                    <h4 className="font-medium mb-3">Agent Capabilities</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {['Natural Language Processing', 'Document Analysis', 'Email Integration', 'Teams Integration', 'Data Extraction', 'Workflow Automation'].map((capability) => (
                        <div key={capability} className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">{capability}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Button>
                      <Settings size={16} className="mr-2" />
                      Configure
                    </Button>
                    <Button variant="outline">
                      <MessageSquare size={16} className="mr-2" />
                      Test Agent
                    </Button>
                    <Button variant="outline">
                      <Users size={16} className="mr-2" />
                      Deploy
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Knowledge Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database size={20} />
              <span>Knowledge Sources</span>
            </CardTitle>
            <CardDescription>
              Integrated data sources from Microsoft 365 and Dataverse
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {knowledgeSources.map((source) => (
                <div key={source.name} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{source.name}</h4>
                    <Badge variant={source.status === 'Synced' ? 'default' : 'secondary'}>
                      {source.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{source.documents.toLocaleString()} documents</p>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">Configure</Button>
                    <Button size="sm" variant="outline">Sync</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CopilotStudio;
