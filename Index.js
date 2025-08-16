import React, { useState, useEffect } from 'react';
import { MapPin, Users, Utensils, TrendingUp, Heart, Calendar, Search, Plus, ChevronRight, Globe, Target, Leaf } from 'lucide-react';

const ZeroHungerHub = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [hungerStats, setHungerStats] = useState({
    hungryPeople: 735000000,
    childrenStunted: 148000000,
    foodInsecure: 2400000000,
    wastedFood: 931000000
  });

  const regions = [
    { id: 'global', name: 'Global', population: '8B' },
    { id: 'africa', name: 'Africa', population: '1.4B' },
    { id: 'asia', name: 'Asia', population: '4.7B' },
    { id: 'americas', name: 'Americas', population: '1B' },
    { id: 'europe', name: 'Europe', population: '750M' }
  ];

  const initiatives = [
    {
      id: 1,
      title: "Community Food Gardens Initiative",
      location: "Kenya, Nairobi",
      impact: "2,500 families fed",
      type: "Agriculture",
      status: "Active",
      funding: 85,
      description: "Establishing sustainable community gardens in urban areas to provide fresh produce"
    },
    {
      id: 2,
      title: "School Feeding Program",
      location: "Bangladesh, Dhaka",
      impact: "15,000 children",
      type: "Nutrition",
      status: "Expanding",
      funding: 67,
      description: "Providing nutritious meals to school children to improve learning outcomes"
    },
    {
      id: 3,
      title: "Smart Farming Technology",
      location: "India, Punjab",
      impact: "500 farmers trained",
      type: "Technology",
      status: "Pilot",
      funding: 92,
      description: "Implementing precision agriculture to increase crop yields sustainably"
    },
    {
      id: 4,
      title: "Food Waste Reduction Network",
      location: "Brazil, São Paulo",
      impact: "50 tons saved/month",
      type: "Waste Reduction",
      status: "Active",
      funding: 78,
      description: "Connecting surplus food from restaurants with food banks and communities"
    }
  ];

  const nutritionData = [
    { nutrient: 'Protein', current: 65, target: 100, unit: 'g/day' },
    { nutrient: 'Vitamin A', current: 45, target: 100, unit: 'μg/day' },
    { nutrient: 'Iron', current: 70, target: 100, unit: 'mg/day' },
    { nutrient: 'Calories', current: 80, target: 100, unit: 'kcal/day' }
  ];

  const sustainabilityMetrics = [
    { label: 'Sustainable Farming', value: 23, total: 100, unit: '%' },
    { label: 'Food Waste Reduction', value: 17, total: 50, unit: '%' },
    { label: 'Water Efficiency', value: 34, total: 100, unit: '%' },
    { label: 'Biodiversity Protection', value: 28, total: 100, unit: '%' }
  ];

  const StatCard = ({ icon: Icon, title, value, subtitle, trend, color = "blue" }) => (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg bg-${color}-100`}>
              <Icon className={`w-5 h-5 text-${color}-600`} />
            </div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          <p className="text-sm text-gray-600">{subtitle}</p>
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <TrendingUp className="w-3 h-3" />
            {trend > 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
    </div>
  );

  const InitiativeCard = ({ initiative }) => (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2">{initiative.title}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <MapPin className="w-4 h-4" />
            {initiative.location}
          </div>
          <p className="text-sm text-gray-700 mb-3">{initiative.description}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          initiative.status === 'Active' ? 'bg-green-100 text-green-700' :
          initiative.status === 'Expanding' ? 'bg-blue-100 text-blue-700' :
          'bg-orange-100 text-orange-700'
        }`}>
          {initiative.status}
        </span>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <span className="font-medium text-gray-900">{initiative.impact}</span>
            <p className="text-gray-600">{initiative.type}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-gray-900">{initiative.funding}%</div>
          <div className="text-xs text-gray-600">Funded</div>
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div 
          className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${initiative.funding}%` }}
        />
      </div>
      
      <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center gap-2">
        Support Initiative
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );

  const NutritionChart = ({ data }) => (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
      <h3 className="font-semibold text-gray-900 mb-4">Global Nutrition Status</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{item.nutrient}</span>
              <span className="text-sm text-gray-600">{item.current}% of target</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  item.current >= 80 ? 'bg-green-500' :
                  item.current >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${item.current}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-600 rounded-lg">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Zero Hunger Hub</h1>
                <p className="text-xs text-gray-600">SDG Goal 2: End Hunger</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: Globe },
                { id: 'initiatives', label: 'Initiatives', icon: Target },
                { id: 'nutrition', label: 'Nutrition', icon: Heart },
                { id: 'sustainability', label: 'Sustainability', icon: Leaf }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">End Hunger by 2030</h2>
                <p className="text-lg mb-6 text-green-100">
                  Join the global movement to achieve zero hunger. Track progress, support initiatives, 
                  and help create a world where everyone has access to safe, nutritious, and sufficient food.
                </p>
                <div className="flex gap-4">
                  <button className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                    Start Initiative
                  </button>
                  <button className="border border-green-200 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            {/* Global Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={Users}
                title="People Hungry"
                value="735M"
                subtitle="Worldwide in 2023"
                trend={-2.1}
                color="red"
              />
              <StatCard
                icon={Heart}
                title="Children Stunted"
                value="148M"
                subtitle="Under age 5"
                trend={-3.4}
                color="orange"
              />
              <StatCard
                icon={Globe}
                title="Food Insecure"
                value="2.4B"
                subtitle="Moderate to severe"
                trend={1.2}
                color="yellow"
              />
              <StatCard
                icon={Utensils}
                title="Food Wasted"
                value="931M"
                subtitle="Tons annually"
                trend={-0.8}
                color="blue"
              />
            </div>

            {/* Region Selector */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Regional Focus</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {regions.map((region) => (
                  <button
                    key={region.id}
                    onClick={() => setSelectedRegion(region.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedRegion === region.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-semibold text-gray-900">{region.name}</div>
                      <div className="text-sm text-gray-600">{region.population}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Plus className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Start New Initiative</h3>
                </div>
                <p className="text-gray-600 mb-4">Launch a food security project in your community</p>
                <button className="text-green-600 font-medium flex items-center gap-1">
                  Get Started <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Search className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Find Local Programs</h3>
                </div>
                <p className="text-gray-600 mb-4">Discover hunger relief efforts near you</p>
                <button className="text-blue-600 font-medium flex items-center gap-1">
                  Search Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Schedule Volunteer</h3>
                </div>
                <p className="text-gray-600 mb-4">Join volunteer activities in your area</p>
                <button className="text-purple-600 font-medium flex items-center gap-1">
                  View Calendar <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Initiatives Tab */}
        {activeTab === 'initiatives' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Active Initiatives</h2>
                <p className="text-gray-600">Supporting communities worldwide to end hunger</p>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search initiatives..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  New Initiative
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {initiatives.map((initiative) => (
                <InitiativeCard key={initiative.id} initiative={initiative} />
              ))}
            </div>
          </div>
        )}

        {/* Nutrition Tab */}
        {activeTab === 'nutrition' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Nutrition Monitoring</h2>
              <p className="text-gray-600">Track global progress toward adequate nutrition for all</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NutritionChart data={nutritionData} />
              
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Nutrition Programs Impact</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-green-900">School Feeding Programs</div>
                      <div className="text-sm text-green-700">370M children reached</div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">+12%</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-blue-900">Micronutrient Supplements</div>
                      <div className="text-sm text-blue-700">2.1B people covered</div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">+8%</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-orange-900">Breastfeeding Support</div>
                      <div className="text-sm text-orange-700">44% exclusive rate</div>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">+3%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sustainability Tab */}
        {activeTab === 'sustainability' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Sustainable Food Systems</h2>
              <p className="text-gray-600">Building resilient agriculture for food security</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sustainabilityMetrics.map((metric, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">{metric.label}</h3>
                  <div className="flex items-end gap-4 mb-4">
                    <div className="text-3xl font-bold text-green-600">{metric.value}{metric.unit}</div>
                    <div className="text-sm text-gray-600 mb-1">of {metric.total}{metric.unit} target</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(metric.value / metric.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Climate-Smart Agriculture</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Leaf className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Regenerative Farming</h4>
                  <p className="text-sm text-gray-600">Practices that restore soil health and biodiversity</p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Water Conservation</h4>
                  <p className="text-sm text-gray-600">Efficient irrigation and water management systems</p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Target className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Precision Agriculture</h4>
                  <p className="text-sm text-gray-600">Technology-driven farming for optimal yields</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ZeroHungerHub;
