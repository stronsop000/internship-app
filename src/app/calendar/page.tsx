'use client';

import { useEffect, useState } from 'react';
import { Opportunity, Task, Company } from '@/types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO } from 'date-fns';

export default function CalendarPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [oppsRes, tasksRes, companiesRes] = await Promise.all([
      fetch('/api/opportunities'),
      fetch('/api/tasks'),
      fetch('/api/companies'),
    ]);
    setOpportunities(await oppsRes.json());
    setTasks(await tasksRes.json());
    setCompanies(await companiesRes.json());
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEventsForDay = (date: Date) => {
    const events: any[] = [];

    opportunities.forEach((opp) => {
      if (opp.deadline && isSameDay(parseISO(opp.deadline), date)) {
        const company = companies.find((c) => c.id === opp.companyId);
        events.push({ type: 'deadline', text: `${opp.role} - ${company?.name}`, color: 'red' });
      }
    });

    tasks.forEach((task) => {
      if (task.dueDate && isSameDay(parseISO(task.dueDate), date)) {
        events.push({ type: 'task', text: task.title, color: 'blue' });
      }
    });

    return events;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Calendar</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
            className="btn-secondary"
          >
            Previous
          </button>
          <button onClick={() => setCurrentDate(new Date())} className="btn-secondary">
            Today
          </button>
          <button
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
            className="btn-secondary"
          >
            Next
          </button>
        </div>
      </div>

      <h2 className="text-xl font-semibold">{format(currentDate, 'MMMM yyyy')}</h2>

      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}

        {days.map((day) => {
          const events = getEventsForDay(day);
          return (
            <div
              key={day.toISOString()}
              className="border border-gray-200 rounded p-2 min-h-[100px] bg-white"
            >
              <div className="font-medium text-sm mb-1">{format(day, 'd')}</div>
              {events.map((event, idx) => (
                <div
                  key={idx}
                  className={`text-xs p-1 mb-1 rounded ${
                    event.color === 'red' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {event.text}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
