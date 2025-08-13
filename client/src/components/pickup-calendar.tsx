import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, startOfWeek, endOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Order } from "@shared/schema";

export default function PickupCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const { data: orders } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  // Get orders for the current month
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Group orders by pickup date (excluding cancelled orders)
  const ordersByDate = useMemo(() => {
    if (!orders) return {};
    
    const grouped: { [key: string]: Order[] } = {};
    orders
      .filter(order => order.status !== 'cancelled') // Exclude cancelled orders
      .forEach(order => {
        const dateKey = format(new Date(order.pickupDate), 'yyyy-MM-dd');
        if (!grouped[dateKey]) {
          grouped[dateKey] = [];
        }
        grouped[dateKey].push(order);
      });
    return grouped;
  }, [orders]);

  // Get orders for selected date
  const selectedDateOrders = selectedDate 
    ? ordersByDate[format(selectedDate, 'yyyy-MM-dd')] || []
    : [];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getOrdersForDate = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return ordersByDate[dateKey] || [];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-500";
      case "confirmed": return "bg-blue-500";
      case "ready": return "bg-purple-500";
      case "completed": return "bg-green-500";
      case "cancelled": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Pickup Calendar
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigateMonth('prev')}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="font-medium min-w-[140px] text-center">
              {format(currentDate, 'MMMM yyyy')}
            </span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigateMonth('next')}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map(day => {
            const dayOrders = getOrdersForDate(day);
            const isCurrentMonth = day.getMonth() === currentDate.getMonth();
            const hasOrders = dayOrders.length > 0;
            
            return (
              <div
                key={day.toISOString()}
                className={`
                  min-h-[80px] p-1 border rounded cursor-pointer transition-colors
                  ${isCurrentMonth ? 'bg-white hover:bg-gray-50' : 'bg-gray-100 text-gray-400'}
                  ${isToday(day) ? 'ring-2 ring-blue-500' : ''}
                  ${hasOrders ? 'border-primary' : 'border-gray-200'}
                `}
                onClick={() => setSelectedDate(day)}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-sm ${isToday(day) ? 'font-bold text-blue-600' : ''}`}>
                    {format(day, 'd')}
                  </span>
                  {hasOrders && (
                    <span className="text-xs bg-primary text-white rounded-full px-1">
                      {dayOrders.length}
                    </span>
                  )}
                </div>
                
                {hasOrders && (
                  <div className="mt-1 space-y-1">
                    {dayOrders.slice(0, 2).map((order, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${getStatusColor(order.status)}`}
                        title={`${order.customerName} - ${order.status}`}
                      />
                    ))}
                    {dayOrders.length > 2 && (
                      <div className="text-xs text-gray-600">+{dayOrders.length - 2}</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Pending</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Confirmed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span>Ready</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Cancelled</span>
          </div>
        </div>

        {/* Selected Date Orders Dialog */}
        {selectedDate && (
          <Dialog open={!!selectedDate} onOpenChange={() => setSelectedDate(null)}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>
                  Pickups for {format(selectedDate, 'MMMM dd, yyyy')}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                {selectedDateOrders.length > 0 ? (
                  selectedDateOrders.map(order => (
                    <div key={order.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{order.customerName}</span>
                        <Badge className={`${getStatusColor(order.status)} text-white text-xs`}>
                          {order.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{order.pickupTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>{order.customerPhone}</span>
                        </div>
                        <div>
                          <span className="font-medium">Total: ${order.total}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    No pickups scheduled for this date
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </CardContent>
    </Card>
  );
}