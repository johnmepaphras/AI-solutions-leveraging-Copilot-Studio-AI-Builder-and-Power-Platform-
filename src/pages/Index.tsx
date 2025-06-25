
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, FileText, Zap, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const ecosystemItems = [
    {
      id: 1,
      title: "AI Builder in Copilot Studio",
      subtitle: "Leveraging Dataverse",
      description: "Build AI Agents with knowledge sources from SharePoint, OneDrive, Teams, and Outlook integrated with Dataverse.",
      icon: Bot,
      features: ["SharePoint Integration", "OneDrive Access", "Teams Connectivity", "Outlook Integration"],
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600",
      route: "/copilot-studio"
    },
    {
      id: 2,
      title: "Form Processing Capabilities",
      subtitle: "Text Recognition & AI",
      description: "Advanced form processing with text extraction, recognition, and summarization capabilities.",
      icon: FileText,
      features: ["Invoice Approval", "Tax Form Data Entry", "Expense Receipt Validation", "Document Processing"],
      color: "bg-green-50 border-green-200",
      iconColor: "text-green-600",
      route: "/form-processing"
    },
    {
      id: 3,
      title: "AI Hub Gateway",
      subtitle: "Power Automate Integration",
      description: "Centralized LLM access and governance through Microsoft Power Automate for enterprise-wide AI management.",
      icon: Zap,
      features: ["Centralized Access", "LLM Governance", "Automated Workflows", "Enterprise Security"],
      color: "bg-purple-50 border-purple-200",
      iconColor: "text-purple-600",
      route: "/ai-hub"
    },
    {
      id: 4,
      title: "Conversational Bot Integration",
      subtitle: "Power Apps & Teams",
      description: "Embed Copilot Studio bots inside Power Apps or Teams using conversational bot blueprints.",
      icon: Users,
      features: ["Power Apps Embedding", "Teams Integration", "Bot Blueprints", "Conversational AI"],
      color: "bg-orange-50 border-orange-200",
      iconColor: "text-orange-600",
      route: "/bot-integration"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Microsoft AI Ecosystem
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI solutions leveraging Copilot Studio, AI Builder, and Power Platform integrations
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Overview Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 mb-12 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Enterprise AI Integration</h2>
              <p className="text-blue-100 text-lg">
                Unified approach to AI deployment across Microsoft 365 and Power Platform
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">4</div>
              <div className="text-blue-100">Core Components</div>
            </div>
          </div>
        </div>

        {/* Ecosystem Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {ecosystemItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Card key={item.id} className={`${item.color} hover:shadow-lg transition-all duration-300 hover:scale-105`}>
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-xl bg-white shadow-sm ${item.iconColor}`}>
                        <IconComponent size={24} />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-gray-900">{item.title}</CardTitle>
                        <CardDescription className="text-sm font-medium text-gray-600">
                          {item.subtitle}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-white/80">
                      {item.id}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {item.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to={item.route}>
                    <Button variant="outline" className="w-full mt-4 hover:bg-white/80">
                      Explore Module <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Integration Flow */}
        <Card className="bg-white border-2 border-dashed border-gray-300">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-900">Integration Architecture</CardTitle>
            <CardDescription className="text-lg">
              Seamless connectivity across Microsoft services
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {["SharePoint", "OneDrive", "Teams", "Outlook"].map((service, index) => (
                <div key={service} className="space-y-2">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <div className="w-8 h-8 bg-blue-600 rounded"></div>
                  </div>
                  <p className="font-medium text-gray-900">{service}</p>
                  {index < 3 && (
                    <ArrowRight className="hidden md:block absolute mt-6 ml-12 text-gray-400" size={20} />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-sm text-gray-600">
                <strong>Dataverse</strong> serves as the central data hub, enabling unified access and governance across all AI services
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            Microsoft AI Ecosystem Dashboard - Enterprise AI Solutions Overview
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
