
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Upload, Eye, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const FormProcessing = () => {
  const [selectedDocument, setSelectedDocument] = useState('invoice-001');

  const documents = [
    {
      id: 'invoice-001',
      name: 'Invoice_Microsoft_2024.pdf',
      type: 'Invoice',
      status: 'Processed',
      confidence: 98,
      extractedFields: 12,
      uploadDate: '2024-01-15'
    },
    {
      id: 'tax-001',
      name: 'Tax_Form_1040.pdf',
      type: 'Tax Form',
      status: 'Processing',
      confidence: 85,
      extractedFields: 8,
      uploadDate: '2024-01-14'
    },
    {
      id: 'receipt-001',
      name: 'Expense_Receipt_001.jpg',
      type: 'Receipt',
      status: 'Approved',
      confidence: 92,
      extractedFields: 6,
      uploadDate: '2024-01-13'
    }
  ];

  const extractedData = {
    'invoice-001': {
      'Invoice Number': 'INV-2024-001',
      'Vendor': 'Microsoft Corporation',
      'Amount': '$2,450.00',
      'Date': '2024-01-10',
      'Due Date': '2024-02-10',
      'Tax Amount': '$245.00',
      'Description': 'Software License Renewal',
      'Payment Status': 'Pending'
    },
    'tax-001': {
      'Form Type': '1040',
      'Tax Year': '2023',
      'Filing Status': 'Single',
      'Total Income': '$85,000',
      'Federal Tax': '$12,500',
      'State Tax': '$3,200'
    },
    'receipt-001': {
      'Merchant': 'Office Supplies Inc.',
      'Amount': '$127.50',
      'Date': '2024-01-12',
      'Category': 'Office Supplies',
      'Payment Method': 'Credit Card'
    }
  };

  const processingCapabilities = [
    {
      title: 'Text Extraction',
      description: 'Extract text from scanned documents and images',
      icon: FileText,
      accuracy: '99.2%'
    },
    {
      title: 'Field Recognition',
      description: 'Identify and extract specific form fields',
      icon: Eye,
      accuracy: '96.8%'
    },
    {
      title: 'Document Classification',
      description: 'Automatically classify document types',
      icon: CheckCircle,
      accuracy: '98.1%'
    },
    {
      title: 'Data Validation',
      description: 'Validate extracted data against business rules',
      icon: AlertCircle,
      accuracy: '94.5%'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Processed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'Processing':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'Approved':
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Form Processing</h1>
          <p className="text-gray-600">AI-powered document processing and data extraction</p>
        </div>

        {/* Processing Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {processingCapabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <Card key={capability.title}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon className="w-5 h-5 text-blue-600" />
                    <h3 className="font-medium">{capability.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{capability.description}</p>
                  <Badge variant="secondary">{capability.accuracy} accuracy</Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Document List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Documents</span>
                  <Button size="sm">
                    <Upload size={16} className="mr-2" />
                    Upload
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedDocument === doc.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedDocument(doc.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-sm truncate">{doc.name}</h3>
                      {getStatusIcon(doc.status)}
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">{doc.type}</Badge>
                      <span className="text-xs text-gray-500">{doc.confidence}% confident</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      {doc.extractedFields} fields • {doc.uploadDate}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Document Preview & Extracted Data */}
          <div className="lg:col-span-2 space-y-6">
            {/* Document Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Document Preview</CardTitle>
                <CardDescription>
                  {documents.find(d => d.id === selectedDocument)?.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-8 text-center">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Document preview would appear here</p>
                  <p className="text-sm text-gray-500 mt-2">
                    {documents.find(d => d.id === selectedDocument)?.type} • 
                    {documents.find(d => d.id === selectedDocument)?.status}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Extracted Data */}
            <Card>
              <CardHeader>
                <CardTitle>Extracted Data</CardTitle>
                <CardDescription>
                  AI-extracted fields with confidence scoring
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(extractedData[selectedDocument as keyof typeof extractedData] || {}).map(([field, value]) => (
                    <div key={field} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <span className="font-medium text-sm">{field}</span>
                        <p className="text-gray-600">{value}</p>
                      </div>
                      <Badge variant="secondary">
                        {Math.floor(Math.random() * 10) + 90}%
                      </Badge>
                    </div>
                  ))}
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <Button>
                    <CheckCircle size={16} className="mr-2" />
                    Approve
                  </Button>
                  <Button variant="outline">
                    <Eye size={16} className="mr-2" />
                    Review
                  </Button>
                  <Button variant="outline">
                    <FileText size={16} className="mr-2" />
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormProcessing;
