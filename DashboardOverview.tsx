import React, { useEffect, useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import { getMenuItems } from '../../data/menuData';
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Truck,
  UtensilsCrossed,
  Star,
  Package
} from 'lucide-react';

export default function DashboardOverview() {
  const { getAllOrders } = useCart();
  const [orders, setOrders] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const allOrders = getAllOrders();
      const items = await getMenuItems();
      setOrders(allOrders || []);
      setMenuItems(items || []);
    };
    
    loadData();
  }, []);

  // Calculate real statistics
  const totalOrders = (orders || []).length;
  const pendingOrders = (orders || []).filter(order => order.status === 'pending').length;
  const preparingOrders = (orders || []).filter(order => order.status === 'preparing').length;
  const deliveredOrders = (orders || []).filter(order => order.status === 'delivered').length;
  const outForDeliveryOrders = (orders || []).filter(order => order.status === 'out-for-delivery').length;
  const totalRevenue = (orders || []).reduce((sum, order) => sum + order.totalAmount, 0);
  const totalMenuItems = (menuItems || []).length;
  
  // Get recent orders (last 5)
  const recentOrders = (orders || [])
    .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
    .slice(0, 5);

  const stats = [
    {
      name: 'Total Orders',
      value: totalOrders.toString(),
      change: totalOrders > 0 ? '+100%' : '0%',
      changeType: 'increase',
      icon: ShoppingBag,
      color: 'bg-blue-500',
      description: 'All time orders'
    },
    {
      name: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      change: totalRevenue > 0 ? '+100%' : '0%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-green-500',
      description: 'Total earnings'
    },
    {
      name: 'Menu Items',
      value: totalMenuItems.toString(),
      change: '+12%',
      changeType: 'increase',
      icon: UtensilsCrossed,
      color: 'bg-purple-500',
      description: 'Available dishes'
    },
    {
      name: 'Pending Orders',
      value: pendingOrders.toString(),
      change: pendingOrders > 0 ? 'Active' : 'None',
      changeType: pendingOrders > 0 ? 'increase' : 'neutral',
      icon: Clock,
      color: 'bg-orange-500',
      description: 'Need attention'
    }
  ];

  const orderStatusStats = [
    {
      name: 'Pending',
      count: pendingOrders,
      icon: Clock,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600 dark:text-yellow-400'
    },
    {
      name: 'Preparing',
      count: preparingOrders,
      icon: Package,
      color: 'bg-orange-500',
      textColor: 'text-orange-600 dark:text-orange-400'
    },
    {
      name: 'Out for Delivery',
      count: outForDeliveryOrders,
      icon: Truck,
      color: 'bg-blue-500',
      textColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      name: 'Delivered',
      count: deliveredOrders,
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-600 dark:text-green-400'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'preparing':
        return <Clock className="w-4 h-4 text-orange-500" />;
      case 'out-for-delivery':
        return <Truck className="w-4 h-4 text-blue-500" />;
      case 'confirmed':
        return <AlertCircle className="w-4 h-4 text-blue-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'preparing':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'out-for-delivery':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Welcome to your HG BITES admin dashboard
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">Last updated</p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {new Date().toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={stat.name}
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 opacity-0 animate-fade-in border-l-4 border-orange-500`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {stat.name}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {stat.description}
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${
                stat.changeType === 'increase' 
                  ? 'text-green-600 dark:text-green-400' 
                  : stat.changeType === 'neutral'
                  ? 'text-gray-600 dark:text-gray-400'
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                from last period
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Order Status Analytics */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {orderStatusStats.map((stat, index) => (
            <div
              key={stat.name}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 opacity-0 animate-fade-in`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.name}
                  </p>
                  <p className={`text-2xl font-bold ${stat.textColor}`}>
                    {stat.count}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className={`${stat.color} h-2 rounded-full transition-all duration-500`}
                    style={{ 
                      width: totalOrders > 0 ? `${(stat.count / totalOrders) * 100}%` : '0%' 
                    }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {totalOrders > 0 ? `${Math.round((stat.count / totalOrders) * 100)}%` : '0%'} of total orders
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Recent Orders
              </h2>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {recentOrders.length} recent orders
              </span>
            </div>
            
            {recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map((order, index) => (
                  <div
                    key={order.id}
                    className={`flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200 opacity-0 animate-fade-in`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(order.status)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {order.id}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {order.customerName} • {order.items.length} items
                        </p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        ₹{order.totalAmount}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTimeAgo(order.orderDate)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No orders yet</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Orders will appear here when customers place them</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions & System Status */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <button className="w-full p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900 dark:to-red-900 text-orange-700 dark:text-orange-300 rounded-lg hover:from-orange-100 hover:to-red-100 dark:hover:from-orange-800 dark:hover:to-red-800 transition-all duration-200 text-left group">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <span className="font-medium block">Pending Orders</span>
                    <span className="text-sm opacity-75">{pendingOrders} orders waiting</span>
                  </div>
                </div>
              </button>
              
              <button className="w-full p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 text-blue-700 dark:text-blue-300 rounded-lg hover:from-blue-100 hover:to-indigo-100 dark:hover:from-blue-800 dark:hover:to-indigo-800 transition-all duration-200 text-left group">
                <div className="flex items-center space-x-3">
                  <UtensilsCrossed className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <span className="font-medium block">Manage Menu</span>
                    <span className="text-sm opacity-75">{totalMenuItems} items available</span>
                  </div>
                </div>
              </button>
              
              <button className="w-full p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900 text-green-700 dark:text-green-300 rounded-lg hover:from-green-100 hover:to-emerald-100 dark:hover:from-green-800 dark:hover:to-emerald-800 transition-all duration-200 text-left group">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <span className="font-medium block">View Analytics</span>
                    <span className="text-sm opacity-75">Revenue & insights</span>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              System Status
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">
                    Order Processing
                  </span>
                </div>
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                  Online
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">
                    Payment Gateway
                  </span>
                </div>
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                  Online
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Delivery Service
                  </span>
                </div>
                <span className="text-sm text-yellow-600 dark:text-yellow-400 font-medium">
                  {outForDeliveryOrders > 0 ? 'Active' : 'Standby'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}