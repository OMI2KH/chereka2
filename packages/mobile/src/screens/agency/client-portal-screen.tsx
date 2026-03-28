'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Shield, 
  Users, 
  FileText, 
  MessageSquare, 
  BarChart3, 
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  MoreVertical
} from 'lucide-react';

// Types
interface Client {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  lastActive: string;
  tier: 'basic' | 'premium' | 'enterprise';
}

interface Project {
  id: string;
  title: string;
  clientId: string;
  status: 'draft' | 'in-progress' | 'review' | 'completed' | 'archived';
  progress: number;
  dueDate: string;
  lastUpdated: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

interface Communication {
  id: string;
  type: 'message' | 'feedback' | 'review' | 'approval';
  title: string;
  preview: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

interface Analytics {
  activeProjects: number;
  completedThisMonth: number;
  pendingApprovals: number;
  clientSatisfaction: number;
}

// Mock data - In production, this would come from API
const mockClients: Client[] = [
  {
    id: '1',
    name: 'Ethiopian Spiritual Heritage Foundation',
    email: 'contact@ethiopianheritage.org',
    status: 'active',
    joinDate: '2024-01-15',
    lastActive: '2024-03-20',
    tier: 'enterprise'
  },
  {
    id: '2',
    name: 'Sacred Arts Collective',
    email: 'info@sacredarts.co',
    status: 'active',
    joinDate: '2024-02-01',
    lastActive: '2024-03-19',
    tier: 'premium'
  },
  {
    id: '3',
    name: 'Legacy Builders Inc',
    email: 'hello@legacybuilders.com',
    status: 'pending',
    joinDate: '2024-03-10',
    lastActive: '2024-03-18',
    tier: 'basic'
  }
];

const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Spiritual Brand Identity Redesign',
    clientId: '1',
    status: 'in-progress',
    progress: 75,
    dueDate: '2024-04-15',
    lastUpdated: '2024-03-20',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Cultural Heritage Website',
    clientId: '1',
    status: 'review',
    progress: 90,
    dueDate: '2024-03-25',
    lastUpdated: '2024-03-19',
    priority: 'urgent'
  },
  {
    id: '3',
    title: 'Sacred Art Portfolio',
    clientId: '2',
    status: 'in-progress',
    progress: 45,
    dueDate: '2024-05-01',
    lastUpdated: '2024-03-18',
    priority: 'medium'
  }
];

const mockCommunications: Communication[] = [
  {
    id: '1',
    type: 'feedback',
    title: 'Brand Identity Feedback',
    preview: 'The team provided excellent feedback on the initial concepts...',
    timestamp: '2024-03-20 14:30',
    read: false,
    priority: 'high'
  },
  {
    id: '2',
    type: 'approval',
    title: 'Website Design Approval Needed',
    preview: 'Please review and approve the final website design mockups...',
    timestamp: '2024-03-19 11:15',
    read: true,
    priority: 'urgent'
  },
  {
    id: '3',
    type: 'message',
    title: 'New Project Inquiry',
    preview: 'We have a new project inquiry from Legacy Builders Inc...',
    timestamp: '2024-03-18 09:45',
    read: true,
    priority: 'medium'
  }
];

const ClientPortalScreen: React.FC = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [communications, setCommunications] = useState<Communication[]>(mockCommunications);
  const [analytics, setAnalytics] = useState<Analytics>({
    activeProjects: 12,
    completedThisMonth: 8,
    pendingApprovals: 3,
    clientSatisfaction: 4.8
  });
  const [selectedClient, setSelectedClient] = useState<Client | null>(mockClients[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Filter clients based on search and filter
  const filteredClients = useCallback(() => {
    return clients.filter(client => {
      const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || client.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [clients, searchTerm, filterStatus]);

  // Get client projects
  const clientProjects = useCallback(() => {
    if (!selectedClient) return [];
    return projects.filter(project => project.clientId === selectedClient.id);
  }, [projects, selectedClient]);

  // Get client communications
  const clientCommunications = useCallback(() => {
    if (!selectedClient) return [];
    return communications.filter(comm => true); // In real app, filter by client
  }, [communications, selectedClient]);

  // Handle client selection
  const handleClientSelect = useCallback((client: Client) => {
    setSelectedClient(client);
  }, []);

  // Handle status update
  const handleStatusUpdate = useCallback(async (projectId: string, newStatus: Project['status']) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProjects(prev => prev.map(project => 
        project.id === projectId ? { ...project, status: newStatus } : project
      ));
    } catch (error) {
      console.error('Failed to update project status:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle file upload
  const handleFileUpload = useCallback(async (files: FileList) => {
    setIsLoading(true);
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Files uploaded:', files);
      // In real app, upload to cloud storage and update project
    } catch (error) {
      console.error('File upload failed:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Format date
  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }, []);

  // Get status badge color
  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'active':
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
      case 'review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'archived':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }, []);

  // Get priority icon
  const getPriorityIcon = useCallback((priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'high':
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'medium':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  }, []);

  return (
    <div className="min-h-screen bg-sacred-bg text-sacred-text">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-sacred-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-sacred-primary" />
              <h1 className="ml-3 text-2xl font-bold text-sacred-text">
                Client Portal
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search clients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-sacred-border rounded-lg focus:ring-2 focus:ring-sacred-primary focus:border-transparent"
                />
              </div>
              <button className="p-2 text-gray-400 hover:text-sacred-text transition-colors">
                <Bell className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-sacred-text transition-colors">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-sacred-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Projects</p>
                <p className="text-3xl font-bold text-sacred-text mt-2">
                  {analytics.activeProjects}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-sacred-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed This Month</p>
                <p className="text-3xl font-bold text-sacred-text mt-2">
                  {analytics.completedThisMonth}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-sacred-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                <p className="text-3xl font-bold text-sacred-text mt-2">
                  {analytics.pendingApprovals}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-sacred-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Client Satisfaction</p>
                <p className="text-3xl font-bold text-sacred-text mt-2">
                  {analytics.clientSatisfaction}/5
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Clients List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-sacred-border">
              <div className="p-6 border-b border-sacred-border">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-sacred-text">Clients</h2>
                  <div className="flex items-center space-x-2">
                    <Filter className="w-4 h-4 text-gray-400" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="border border-sacred-border rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-sacred-primary focus:border-transparent"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {filteredClients().map((client) => (
                  <div
                    key={client.id}
                    className={`p-4 border-b border-sacred-border cursor-pointer transition-colors ${
                      selectedClient?.id === client.id
                        ? 'bg-sacred-primary bg-opacity-5 border-l-4 border-l-sacred-primary'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => handleClientSelect(client)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-sacred-primary bg-opacity-10 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-sacred-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-sacred-text">{client.name}</h3>
                          <p className="text-sm text-gray-500">{client.email}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          client.status
                        )}`}
                      >
                        {client.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                      <span>Tier: {client.tier}</span>
                      <span>Joined: {formatDate(client.joinDate)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Client Details & Projects */}
          <div className="lg:col-span-2 space-y-8">
            {selectedClient ? (
              <>
                {/* Client Header */}
                <div className="bg-white rounded-xl shadow-sm border border-sacred-border p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-sacred-primary bg-opacity-10 rounded-full flex items-center justify-center">
                        <Users className="w-8 h-8 text-sacred-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-sacred-text">
                          {selectedClient.name}
                        </h2>
                        <p className="text-gray-600">{selectedClient.email}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                              selectedClient.status
                            )}`}
                          >
                            {selectedClient.status}
                          </span>
                          <span className="text-sm text-gray-500">
                            Tier: <span className="font-medium">{selectedClient.tier}</span>
                          </span>
                          <span className="text-sm text-gray-500">
                            Last active: {formatDate(selectedClient.lastActive)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="px-4 py-2 bg-sacred-primary text-white rounded-lg hover:bg-sacred-primary-dark transition-colors">
                        Send Message
                      </button>
                      <button className="p-2 text-gray-400 hover:text-sacred-text transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Projects Section */}
                <div className="bg-white rounded-xl shadow-sm border border-sacred-border">
                  <div className="p-6 border-b border-sacred-border">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-sacred-text">Projects</h3>
                      <button className="px-4 py-2 bg-sacred-primary text-white rounded-lg hover:bg-sacred-primary-dark transition-colors">
                        New Project
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    {clientProjects().length > 0 ? (
                      <div className="space-y-4">
                        {clientProjects().map((project) => (
                          <div
                            key={project.id}
                            className="flex items-center justify-between p-4 border border-sacred-border rounded-lg hover:shadow-sm transition-shadow"
                          >
                            <div className="flex items-center space-x-4">
                              {getPriorityIcon(project.priority)}
                              <div>
                                <h4 className="font-medium text-sacred-text">
                                  {project.title}
                                </h4>
                                <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                                  <span>Due: {formatDate(project.dueDate)}</span>
                                  <span>Progress: {project.progress}%</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                                  project.status
                                )}`}
                              >
                                {project.status}
                              </span>
                              <div className="flex items-center space-x-1">
                                <button
                                  onClick={() => handleStatusUpdate(project.id, 'review')}
                                  className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                  title="View"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(project.id, 'in-progress')}
                                  className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                                  title="Edit"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(project.id, 'archived')}
                                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No projects found for this client.</p>
                        <button className="mt-4 px-4 py-2 bg-sacred-primary text-white rounded-lg hover:bg-sacred-primary-dark transition-colors">
                          Create First Project
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Communications Section */}
                <div className="bg-white rounded-xl shadow-sm border border-sacred-border">
                  <div className="p-6 border-b border-sacred-border">
                    <h3 className="text-lg font-semibold text-sacred-text">
                      Recent Communications
                    </h3>
                  </div>

                  <div className="p-6">
                    {clientCommunications().length > 0 ? (
                      <div className="space-y-4">
                        {clientCommunications().map((comm) => (
                          <div
                            key={comm.id}
                            className={`p-4 border border-sacred-border rounded-lg ${
                              !comm.read ? 'bg-blue-50 border-blue-200' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <MessageSquare className="w-5 h-5 text-gray-400" />
                                <div>
                                  <h4 className="font-medium text-sacred-text">
                                    {comm.title}
                                  </h4>
                                  <p className="text-sm text-gray-600 mt-1">
                                    {comm.preview}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm text-gray-500">{comm.timestamp}</p>
                                {comm.priority === 'urgent' && (
                                  <span className="inline-block mt-1 px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                    Urgent
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No recent communications.</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-sacred-border p-12 text-center">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Client Selected
                </h3>
                <p className="text-gray-500 mb-6">
                  Select a client from the list to view their details and projects.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPortalScreen;