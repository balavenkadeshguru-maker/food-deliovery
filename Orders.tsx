import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { Clock, CheckCircle, Truck, Package, Star, Trash2 } from 'lucide-react';

export default function Orders() {
  const { getUserOrders, removeOrder } = useCart();
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  
  const userOrders = getUserOrders();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'preparing':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'out-for-delivery':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'preparing':
        return <Package className="w-4 h-4" />;
      case 'out-for-delivery':
        return <Truck className="w-4 h-4" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const filteredOrders = selectedStatus === 'all' 
    ? userOrders 
    : userOrders.filter(order => order.status === selectedStatus);

  const handleRemoveOrder = (orderId: string) => {
    if (window.confirm('Are you sure you want to remove this order from your history?')) {
      removeOrder(orderId);
    }
  };

  if (userOrders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">No orders yet</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Start ordering delicious food from our partner restaurants
          </p>
          <a
            href="/menu"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105"
          >
            <Package className="w-5 h-5" />
            <span>Browse Menu</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Orders</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your current and past orders ({userOrders.length} total)
          </p>
        </div>

        {/* Status Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'confirmed', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedStatus === status
                    ? 'bg-orange-500 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {status === 'all' ? 'All Orders' : status.replace('-', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order, index) => (
            <div
              key={order.id}
              className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 opacity-0 animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    Order #{order.id}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {new Date(order.orderDate).toLocaleDateString()} at {new Date(order.orderDate).toLocaleTimeString()}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Delivery to: {order.deliveryAddress}
                  </p>
                </div>
                <div className="mt-4 sm:mt-0 flex items-center space-x-4">
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span>{order.status.replace('-', ' ').toUpperCase()}</span>
                  </span>
                  {order.status !== 'delivered' && order.estimatedDeliveryTime > 0 && (
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      ETA: {order.estimatedDeliveryTime}min
                    </span>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-3 mb-6">
                {order.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {item.hotel} • Quantity: {item.quantity} × ₹{item.price}
                      </p>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      ₹{item.quantity * item.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-6 border-t dark:border-gray-700">
                <div>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    Total: ₹{order.totalAmount}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Payment: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Google Pay'}
                  </p>
                </div>
                <div className="mt-4 sm:mt-0 flex space-x-3">
                  {order.status === 'delivered' && (
                    <>
                      <button className="flex items-center space-x-1 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors duration-200">
                        <Star className="w-4 h-4" />
                        <span>Rate Order</span>
                      </button>
                      <button 
                        onClick={() => handleRemoveOrder(order.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Remove</span>
                      </button>
                    </>
                  )}
                  {order.status !== 'delivered' && order.status !== 'cancelled' && (
                    <>
                      <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        Track Order
                      </button>
                      <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-200">
                        Reorder
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && userOrders.length > 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No orders found
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              No orders match the selected status filter
            </p>
          </div>
        )}
      </div>
    </div>
  );
}