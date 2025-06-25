
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Settings, BarChart3, Key, Users, Clock, AlertTriangle } from 'lucide-react';

const AIHub = () => {
  const [selectedModel, setSelectedModel] = useState('gpt-4');

  const llmModels = [
    {
      id: 'gpt-4',
      name: 'GPT-4',
      provider: 'OpenAI',
      status: 'Active',
      requests: 12547,
      cost: '$1,247.50',
      latency: '850ms'
    },
    {
      id: 'gpt-35-turbo',
      name: 'GPT-3.5 Turbo',
      provider: 'OpenAI',
      status: 'Active',
      requests: 34562,
      cost: '$452.30',
      latency: '450ms'
    },
    {
      id: 'claude-3',
      name: 'Claude 3',
      provider: 'Anthropic',
      status: 'Active',
      requests: 8934,
      cost: '$892.15',
      latency: '720ms'
    },
    {
      id: 'gemini-pro',
      name: 'Gemini Pro',
      provider: 'Google',
      status: 'Inactive',
      requests: 0,
      cost: '$0.00',
      latency: 'N/A'
    }
  ];

  const governanceRules = [
    {
      id: 1,
      name: 'Content Filtering',
      description: 'Filter inappropriate content and PII',
      status: 'Active',
      severity: 'High'
    },
    {
      id: 2,
      name: 'Rate Limiting',
      description: 'Limit requests per user/application',
      status: 'Active',
      severity: 'Medium'
    },
    {
      id: 3,
      name: 'Cost Control',
      description: 'Monitor and cap AI usage costs',
      status: 'Active',
      severity: 'High'
    },
    {
      id: 4,
      name: 'Data Retention',
      description: 'Automatic deletion of sensitive data',
      status: 'Active',
      severity: 'Medium'
    }
  ];

  const applications = [
    {
      name: 'Customer Service Bot',
      apiKey: 'cs-bot-****-****',
      requests: 5647,
      status: 'Active'
    },
    {
      name: 'Document Processor',
      apiKey: 'doc-proc-****-****',
      requests: 2341,
      status: 'Active'
    },
    {
      name: 'Sales Assistant',
      apiKey: 'sales-asst-****-****',
      requests: 1876,
      status: 'Inactive'
    }
  ];

  const usageMetrics = [
    { label: 'Total Requests', value: '56,043', change: '+12%' },
    { label: 'Active Models', value: '3', change: '0%' },
    { label: 'Monthly Cost', value: '$2,591.95', change: '+8%' },
    { label: 'Avg Latency', value: '673ms', change: '-5%' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Hub Gateway</h1>
          <p className="text-gray-600">Centralized LLM access and governance through Power Automate</p>
        </div>

        {/* Usage Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {usageMetrics.map((metric) => (
            <Card key={metric.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{metric.label}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                  </div>
                  <Badge variant={metric.change.startsWith('+') ? 'default' : 'secondary'}>
                    {metric.change}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* LLM Models */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap size={20} />
                  <span>LLM Models</span>
                </CardTitle>
                <CardDescription>
                  Manage and monitor AI model endpoints
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {llmModels.map((model) => (
                    <div
                      key={model.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedModel === model.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedModel(model.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-medium">{model.name}</h3>
                          <p className="text-sm text-gray-600">{model.provider}</p>
                        </div>
                        <Badge variant={model.status === 'Active' ? 'default' : 'secondary'}>
                          {model.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Requests</span>
                          <p className="font-medium">{model.requests.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Cost</span>
                          <p className="font-medium">{model.cost}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Latency</span>
                          <p className="font-medium">{model.latency}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Governance Rules */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield size={20} />
                  <span>Governance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {governanceRules.map((rule) => (
                  <div key={rule.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{rule.name}</h4>
                      <Badge variant={rule.severity === 'High' ? 'destructive' : 'secondary'}>
                        {rule.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{rule.description}</p>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${rule.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                      <span className="text-xs">{rule.status}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Applications & API Keys */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key size={20} />
                <span>API Access</span>
              </CardTitle>
              <CardDescription>
                Manage application access and API keys
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{app.name}</h4>
                      <p className="text-sm text-gray-600">{app.apiKey}</p>
                      <p className="text-xs text-gray-500">{app.requests.toLocaleString()} requests</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={app.status === 'Active' ? 'default' : 'secondary'}>
                        {app.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Settings size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4">
                <Key size={16} className="mr-2" />
                Generate New API Key
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 size={20} />
                <span>Usage Analytics</span>
              </CardTitle>
              <CardDescription>
                Monitor AI usage patterns and performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-100 rounded-lg p-6 text-center">
                  <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Usage analytics chart would appear here</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock size={14} className="text-blue-600" />
                      <span className="text-blue-700">Peak Hours</span>
                    </div>
                    <p className="font-medium">9 AM - 5 PM</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <AlertTriangle size={14} className="text-yellow-600" />
                      <span className="text-yellow-700">Rate Limits</span>
                    </div>
                    <p className="font-medium">3 warnings</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIHub;
