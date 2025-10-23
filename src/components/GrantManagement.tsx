import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, Building2, Mail, Calendar, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

interface Organization {
  id: string;
  name: string;
  type: string;
  website: string | null;
  grant_program_name: string | null;
  contact_email: string | null;
  estimated_support_value: string | null;
  notes: string;
}

interface GrantApplication {
  id: string;
  organization_id: string;
  status: string;
  application_date: string | null;
  deadline: string | null;
  response_date: string | null;
  amount_requested: string | null;
  amount_approved: string | null;
  priority: string;
  contact_person: string | null;
  next_action: string | null;
  next_action_date: string | null;
  notes: string;
}

export default function GrantManagement() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [applications, setApplications] = useState<GrantApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddOrg, setShowAddOrg] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data: orgsData } = await supabase
      .from('organizations')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: appsData } = await supabase
      .from('grant_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (orgsData) setOrganizations(orgsData);
    if (appsData) setApplications(appsData);
    setLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'contacted':
        return <Mail className="w-5 h-5 text-blue-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'contacted':
        return 'bg-blue-100 text-blue-800';
      case 'follow_up':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const statsData = {
    total: applications.length,
    notContacted: applications.filter(a => a.status === 'not_contacted').length,
    contacted: applications.filter(a => a.status === 'contacted' || a.status === 'pending').length,
    approved: applications.filter(a => a.status === 'approved').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <div className="text-gray-600">Loading grant data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Grant Management Dashboard</h1>
              <p className="text-gray-600">Track outreach and manage grant applications</p>
            </div>
            <button
              onClick={() => setShowAddOrg(true)}
              className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
            >
              <Plus className="w-5 h-5" />
              Add Organization
            </button>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-gray-900 mb-1">{statsData.total}</div>
              <div className="text-sm text-gray-600">Total Applications</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-gray-500 mb-1">{statsData.notContacted}</div>
              <div className="text-sm text-gray-600">Not Yet Contacted</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-blue-600 mb-1">{statsData.contacted}</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-green-600 mb-1">{statsData.approved}</div>
              <div className="text-sm text-gray-600">Approved</div>
            </div>
          </div>
        </div>

        {showAddOrg && (
          <div className="bg-white rounded-lg p-6 shadow-lg mb-8 border-2 border-amber-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Add New Organization</h3>
            <p className="text-gray-600 mb-4">
              This is a demonstration interface. In production, you would have a full form here to add organizations
              and track grant applications.
            </p>
            <button
              onClick={() => setShowAddOrg(false)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              Close
            </button>
          </div>
        )}

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Organizations & Applications</h2>
          </div>

          {organizations.length === 0 ? (
            <div className="p-12 text-center">
              <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Organizations Yet</h3>
              <p className="text-gray-600 mb-6">
                Start by adding organizations you want to reach out to for grant support.
              </p>
              <button
                onClick={() => setShowAddOrg(true)}
                className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
              >
                Add Your First Organization
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {organizations.map((org) => {
                const orgApplications = applications.filter(a => a.organization_id === org.id);
                const latestApp = orgApplications[0];

                return (
                  <div key={org.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <Building2 className="w-6 h-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{org.name}</h3>
                          {org.grant_program_name && (
                            <p className="text-sm text-gray-600">{org.grant_program_name}</p>
                          )}
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span className="px-2 py-1 bg-gray-100 rounded">{org.type.replace('_', ' ')}</span>
                            {org.website && (
                              <a href={org.website} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
                                Website
                              </a>
                            )}
                            {org.contact_email && (
                              <span className="flex items-center gap-1">
                                <Mail className="w-3 h-3" />
                                {org.contact_email}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      {latestApp && (
                        <div className="flex items-center gap-2">
                          {getStatusIcon(latestApp.status)}
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(latestApp.status)}`}>
                            {latestApp.status.replace('_', ' ')}
                          </span>
                        </div>
                      )}
                    </div>

                    {org.estimated_support_value && (
                      <div className="text-sm text-gray-700 mb-2">
                        <span className="font-medium">Estimated Support:</span> {org.estimated_support_value}
                      </div>
                    )}

                    {latestApp && (
                      <div className="mt-3 pt-3 border-t border-gray-100 text-sm">
                        <div className="grid md:grid-cols-3 gap-4">
                          {latestApp.application_date && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>Applied: {new Date(latestApp.application_date).toLocaleDateString()}</span>
                            </div>
                          )}
                          {latestApp.next_action_date && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>Next: {new Date(latestApp.next_action_date).toLocaleDateString()}</span>
                            </div>
                          )}
                          {latestApp.amount_requested && (
                            <div className="text-gray-600">
                              <span className="font-medium">Requested:</span> {latestApp.amount_requested}
                            </div>
                          )}
                        </div>
                        {latestApp.notes && (
                          <div className="mt-2 text-gray-600 italic">
                            {latestApp.notes}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Note: Demo Mode</h3>
          <p className="text-sm text-gray-700">
            This is a demonstration of the grant management system. In production, this would include full CRUD
            functionality for organizations, applications, contact history, and detailed tracking of all outreach efforts.
            Authentication would be required to access this admin interface.
          </p>
        </div>
      </div>
    </div>
  );
}
