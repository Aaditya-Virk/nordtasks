import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const generateId = () => Math.random().toString(36).substr(2, 9);
const today = new Date();

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { width: 100%; height: 100%; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #F5F3EF;
    color: #1C1C1C;
  }

  .app {
    min-height: 100vh;
    padding: 36px 48px;
    background: #F5F3EF;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 36px;
  }

  .header-title {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    font-weight: 400;
    color: #1C1C1C;
    letter-spacing: -0.5px;
    line-height: 1;
  }

  .header-date {
    font-size: 13px;
    color: #A0998E;
    margin-top: 6px;
    font-weight: 400;
    letter-spacing: 0.3px;
  }

  .tab-group {
    display: flex;
    gap: 2px;
    background: #EAE7E1;
    border-radius: 12px;
    padding: 3px;
  }

  .tab-btn {
    padding: 8px 22px;
    border-radius: 9px;
    border: none;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.15s ease;
    letter-spacing: 0.1px;
  }

  .tab-btn.active {
    background: #fff;
    color: #1C1C1C;
    box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  }

  .tab-btn.inactive {
    background: transparent;
    color: #9B9287;
  }

  .grid-both {
    display: grid;
    grid-template-columns: 380px 1fr;
    gap: 20px;
    align-items: start;
  }

  .grid-single {
    display: grid;
    grid-template-columns: 1fr;
    max-width: 720px;
    margin: 0 auto;
  }

  .card {
    background: #fff;
    border-radius: 18px;
    padding: 28px;
    border: 1px solid #EAE7E1;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 22px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: #1C1C1C;
    letter-spacing: -0.2px;
  }

  .badge {
    background: #F5F3EF;
    border-radius: 20px;
    padding: 3px 10px;
    font-size: 12px;
    color: #9B9287;
    font-weight: 500;
  }

  .input-row {
    display: flex;
    gap: 8px;
    margin-bottom: 18px;
  }

  .task-input {
    flex: 1;
    padding: 10px 14px;
    border-radius: 10px;
    border: 1.5px solid #EAE7E1;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    background: #FAFAF8;
    color: #1C1C1C;
    transition: border-color 0.15s;
  }

  .task-input:focus { border-color: #C8C0B4; }
  .task-input::placeholder { color: #C4BBB0; }

  .priority-select {
    padding: 10px 10px;
    border-radius: 10px;
    border: 1.5px solid #EAE7E1;
    font-size: 12px;
    font-family: 'DM Sans', sans-serif;
    background: #FAFAF8;
    color: #5C5550;
    cursor: pointer;
    outline: none;
  }

  .add-btn {
    padding: 10px 16px;
    border-radius: 10px;
    border: none;
    background: #1C1C1C;
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    font-weight: 300;
    line-height: 1;
    transition: background 0.15s;
  }

  .add-btn:hover { background: #333; border-color: transparent; }

  .task-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 14px;
    border-radius: 12px;
    background: #FAFAF8;
    border: 1px solid #F0EDE8;
    margin-bottom: 6px;
    transition: background 0.1s;
  }

  .task-item:hover { background: #F5F3EF; border-color: transparent; }
  .task-item.done { opacity: 0.55; }

  .check-btn {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
  }

  .check-btn:hover { border-color: transparent !important; }

  .task-text {
    flex: 1;
    font-size: 14px;
    color: #3C3835;
    line-height: 1.4;
  }

  .priority-tag {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 6px;
    letter-spacing: 0.2px;
  }

  .delete-btn {
    background: none;
    border: none;
    color: #D4CFC8;
    cursor: pointer;
    font-size: 18px;
    padding: 0;
    line-height: 1;
    transition: color 0.1s;
  }

  .delete-btn:hover { color: #A09890; border-color: transparent; background: none; }

  .section-label {
    font-size: 11px;
    color: #B5AEA6;
    margin: 12px 0 6px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .cal-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .cal-nav-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: #9B9287;
    font-size: 20px;
    padding: 4px 10px;
    border-radius: 8px;
    line-height: 1;
    transition: color 0.15s;
  }

  .cal-nav-btn:hover { color: #1C1C1C; background: #F5F3EF; border-color: transparent; }

  .cal-month {
    font-family: 'DM Serif Display', serif;
    font-size: 18px;
    font-weight: 400;
    color: #1C1C1C;
  }

  .cal-days-header {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    margin-bottom: 6px;
  }

  .cal-day-label {
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    color: #C4BBB0;
    padding: 4px 0;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .cal-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
  }

  .cal-day-btn {
    padding: 8px 2px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.12s;
    min-height: 50px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    background: transparent;
    color: #3C3835;
  }

  .cal-day-btn:hover { background: #F5F3EF; border-color: transparent; }
  .cal-day-btn.today { background: #F0EDE8; color: #1C1C1C; font-weight: 700; }
  .cal-day-btn.selected { background: #1C1C1C !important; color: #fff !important; font-weight: 700; }

  .event-dots { display: flex; gap: 2px; justify-content: center; }
  .event-dot { width: 4px; height: 4px; border-radius: 50%; }

  .events-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
  }

  .events-date { font-size: 14px; font-weight: 600; color: #1C1C1C; }

  .add-event-btn {
    padding: 6px 14px;
    border-radius: 9px;
    border: none;
    font-size: 12px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.15s;
    letter-spacing: 0.2px;
  }

  .add-event-btn.open { background: #F0EDE8; color: #5C5550; }
  .add-event-btn.closed { background: #1C1C1C; color: #fff; }

  .event-form {
    background: #FAFAF8;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border: 1px solid #EAE7E1;
  }

  .event-input {
    padding: 9px 13px;
    border-radius: 9px;
    border: 1.5px solid #EAE7E1;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    background: #fff;
    color: #1C1C1C;
    transition: border-color 0.15s;
  }

  .event-input:focus { border-color: #C8C0B4; }
  .event-input::placeholder { color: #C4BBB0; }

  .event-row { display: flex; gap: 8px; }

  .event-submit-btn {
    padding: 9px;
    border-radius: 9px;
    border: none;
    background: #1C1C1C;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
  }

  .event-submit-btn:hover { background: #333; border-color: transparent; }

  .event-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    margin-bottom: 8px;
  }

  .event-bar { width: 3px; height: 34px; border-radius: 2px; flex-shrink: 0; }
  .event-title { font-size: 14px; font-weight: 600; color: #1C1C1C; }
  .event-time { font-size: 12px; margin-top: 2px; }
  .empty-state { text-align: center; padding: 20px 0; color: #C4BBB0; font-size: 13px; }
`;

export default function App() {
  const [activeTab, setActiveTab] = useState("both");
  const [todos, setTodos] = useState([
    { id: generateId(), text: "Review project proposal", done: false, priority: "high" },
    { id: generateId(), text: "Call dentist", done: false, priority: "medium" },
    { id: generateId(), text: "Buy groceries", done: true, priority: "low" },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [priority, setPriority] = useState("medium");
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [events, setEvents] = useState([
    { id: generateId(), title: "Team Standup", date: new Date(today.getFullYear(), today.getMonth(), today.getDate()), time: "09:00", color: "sage" },
    { id: generateId(), title: "Lunch with Sarah", date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2), time: "12:30", color: "rose" },
    { id: generateId(), title: "Project Deadline", date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5), time: "17:00", color: "amber" },
  ]);
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventTime, setNewEventTime] = useState("09:00");
  const [newEventColor, setNewEventColor] = useState("sage");
  const [showEventForm, setShowEventForm] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: generateId(), text: newTodo.trim(), done: false, priority }]);
    setNewTodo("");
  };

  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));

  const addEvent = () => {
    if (!newEventTitle.trim()) return;
    setEvents([...events, {
      id: generateId(),
      title: newEventTitle.trim(),
      date: new Date(selectedYear, selectedMonth, selectedDay),
      time: newEventTime,
      color: newEventColor
    }]);
    setNewEventTitle("");
    setShowEventForm(false);
  };

  const deleteEvent = (id) => setEvents(events.filter(e => e.id !== id));

  const getEventsForDay = (d) => events.filter(e =>
    e.date.getFullYear() === year && e.date.getMonth() === month && e.date.getDate() === d
  );

  const selectedDateEvents = events.filter(e =>
    e.date.getDate() === selectedDay && e.date.getMonth() === selectedMonth && e.date.getFullYear() === selectedYear
  ).sort((a, b) => a.time.localeCompare(b.time));

  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const isSelected = (d) => d === selectedDay && month === selectedMonth && year === selectedYear;

  const colorMap = {
    sage:  { dot: "#7C9E8A", bg: "rgba(124,158,138,0.10)", text: "#5C8A6E", border: "rgba(124,158,138,0.3)" },
    rose:  { dot: "#D4788A", bg: "rgba(212,120,138,0.10)", text: "#C45E72", border: "rgba(212,120,138,0.3)" },
    amber: { dot: "#C9943A", bg: "rgba(201,148,58,0.10)",  text: "#B07E28", border: "rgba(201,148,58,0.3)"  },
    slate: { dot: "#7A8FA6", bg: "rgba(122,143,166,0.10)", text: "#5E7A96", border: "rgba(122,143,166,0.3)" },
    mauve: { dot: "#9E7CB0", bg: "rgba(158,124,176,0.10)", text: "#8A62A0", border: "rgba(158,124,176,0.3)" },
  };

  const priorityMap = {
    high:   { color: "#C85A6A", label: "High", bg: "rgba(200,90,106,0.08)" },
    medium: { color: "#C9943A", label: "Med",  bg: "rgba(201,148,58,0.08)" },
    low:    { color: "#7C9E8A", label: "Low",  bg: "rgba(124,158,138,0.08)" },
  };

  const pendingTodos = todos.filter(t => !t.done);
  const doneTodos = todos.filter(t => t.done);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div>
            <div className="header-title">My Workspace</div>
            <div className="header-date">
              {today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </div>
          </div>
          <div className="tab-group">
            {[["both", "Both"], ["todos", "Tasks"], ["calendar", "Calendar"]].map(([key, label]) => (
              <button key={key} onClick={() => setActiveTab(key)} className={`tab-btn ${activeTab === key ? "active" : "inactive"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={activeTab === "both" ? "grid-both" : "grid-single"}>

          {/* TASKS */}
          {(activeTab === "todos" || activeTab === "both") && (
            <div className="card">
              <div className="card-header">
                <span className="card-title">Tasks</span>
                <span className="badge">{pendingTodos.length} remaining</span>
              </div>
              <div className="input-row">
                <input className="task-input" value={newTodo} onChange={e => setNewTodo(e.target.value)} onKeyDown={e => e.key === "Enter" && addTodo()} placeholder="Add a task..." />
                <select className="priority-select" value={priority} onChange={e => setPriority(e.target.value)}>
                  <option value="high">🔴 High</option>
                  <option value="medium">🟡 Med</option>
                  <option value="low">🟢 Low</option>
                </select>
                <button className="add-btn" onClick={addTodo}>+</button>
              </div>

              {pendingTodos.map(todo => (
                <div key={todo.id} className="task-item">
                  <button className="check-btn" onClick={() => toggleTodo(todo.id)} style={{ border: `2px solid ${priorityMap[todo.priority].color}`, background: "transparent" }} />
                  <span className="task-text">{todo.text}</span>
                  <span className="priority-tag" style={{ color: priorityMap[todo.priority].color, background: priorityMap[todo.priority].bg }}>{priorityMap[todo.priority].label}</span>
                  <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>×</button>
                </div>
              ))}

              {doneTodos.length > 0 && (
                <>
                  <div className="section-label">Completed</div>
                  {doneTodos.map(todo => (
                    <div key={todo.id} className="task-item done">
                      <button className="check-btn" onClick={() => toggleTodo(todo.id)} style={{ border: "none", background: "#7C9E8A", color: "#fff", fontSize: 11 }}>✓</button>
                      <span className="task-text" style={{ textDecoration: "line-through", color: "#B5AEA6" }}>{todo.text}</span>
                      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>×</button>
                    </div>
                  ))}
                </>
              )}

              {todos.length === 0 && <div className="empty-state">No tasks yet — add one above</div>}
            </div>
          )}

          {/* CALENDAR */}
          {(activeTab === "calendar" || activeTab === "both") && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="card">
                <div className="cal-nav">
                  <button className="cal-nav-btn" onClick={prevMonth}>‹</button>
                  <span className="cal-month">{MONTHS[month]} {year}</span>
                  <button className="cal-nav-btn" onClick={nextMonth}>›</button>
                </div>
                <div className="cal-days-header">
                  {DAYS.map(d => <div key={d} className="cal-day-label">{d}</div>)}
                </div>
                <div className="cal-grid">
                  {Array(firstDay).fill(null).map((_, i) => <div key={`e-${i}`} />)}
                  {Array(daysInMonth).fill(null).map((_, i) => {
                    const d = i + 1;
                    const dayEvents = getEventsForDay(d);
                    const sel = isSelected(d);
                    const tod = isToday(d);
                    return (
                      <button key={d} className={`cal-day-btn ${sel ? "selected" : tod ? "today" : ""}`} onClick={() => { setSelectedDay(d); setSelectedMonth(month); setSelectedYear(year); }}>
                        {d}
                        {dayEvents.length > 0 && (
                          <div className="event-dots">
                            {dayEvents.slice(0, 3).map(ev => (
                              <div key={ev.id} className="event-dot" style={{ background: sel ? "rgba(255,255,255,0.7)" : colorMap[ev.color]?.dot || "#7C9E8A" }} />
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="card">
                <div className="events-header">
                  <span className="events-date">{selectedDay} {MONTHS[selectedMonth]}</span>
                  <button className={`add-event-btn ${showEventForm ? "open" : "closed"}`} onClick={() => setShowEventForm(!showEventForm)}>
                    {showEventForm ? "Cancel" : "+ Event"}
                  </button>
                </div>

                {showEventForm && (
                  <div className="event-form">
                    <input className="event-input" value={newEventTitle} onChange={e => setNewEventTitle(e.target.value)} onKeyDown={e => e.key === "Enter" && addEvent()} placeholder="Event title..." />
                    <div className="event-row">
                      <input type="time" className="event-input" style={{ flex: 1 }} value={newEventTime} onChange={e => setNewEventTime(e.target.value)} />
                      <select className="event-input" style={{ flex: 1 }} value={newEventColor} onChange={e => setNewEventColor(e.target.value)}>
                        <option value="sage">🌿 Sage</option>
                        <option value="rose">🌸 Rose</option>
                        <option value="amber">🍂 Amber</option>
                        <option value="slate">🩵 Slate</option>
                        <option value="mauve">🪻 Mauve</option>
                      </select>
                    </div>
                    <button className="event-submit-btn" onClick={addEvent}>Add Event</button>
                  </div>
                )}

                {selectedDateEvents.length === 0 ? (
                  <div className="empty-state">No events — click + Event to add one</div>
                ) : selectedDateEvents.map(ev => {
                  const c = colorMap[ev.color] || colorMap.sage;
                  return (
                    <div key={ev.id} className="event-item" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                      <div className="event-bar" style={{ background: c.dot }} />
                      <div style={{ flex: 1 }}>
                        <div className="event-title">{ev.title}</div>
                        <div className="event-time" style={{ color: c.text }}>{ev.time}</div>
                      </div>
                      <button className="delete-btn" onClick={() => deleteEvent(ev.id)}>×</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}