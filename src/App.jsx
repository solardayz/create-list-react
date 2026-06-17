import { useState, useEffect } from 'react'
import initialEventsData from './data/events.json'
import './App.css'

// Inline SVG Icons
const Icons = {
  ChevronLeft: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  ),
  Plus: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5v14"/>
    </svg>
  ),
  Trash: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>
    </svg>
  ),
  Edit: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
    </svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Copy: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
    </svg>
  ),
  Download: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
    </svg>
  ),
  CalendarIcon: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
  ),
  Code: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"/>
    </svg>
  ),
  Reset: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M3 21v-5h5"/>
    </svg>
  ),
  Warning: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
    </svg>
  )
}

function App() {
  // 1. Initial State setup (with default data from events.json)
  const [events, setEvents] = useState(initialEventsData)

  // Load events from server on component mount
  useEffect(() => {
    fetch('/api/events')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch events from server')
        return res.json()
      })
      .then(data => {
        setEvents(data)
      })
      .catch(err => console.error('Error loading events:', err))
  }, [])

  // Helper to update state and persist changes to the server (events.json)
  const updateEventsAndPersist = (updatedEvents) => {
    setEvents(updatedEvents)
    fetch('/api/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedEvents)
    })
      .catch(err => console.error('Error saving events:', err))
  }
  
  // Set initial selected date to '2026-06-17' (current local date in user context)
  const [selectedDateStr, setSelectedDateStr] = useState('2026-06-17')
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 5, 1)) // June 2026 (0-indexed month)
  
  // Tabs: 'details' or 'json'
  const [activeTab, setActiveTab] = useState('details')
  
  // Category Filtering: 'all', 'work', 'study', 'health', 'personal'
  const [filterCategory, setFilterCategory] = useState('all')
  
  // Modal states
  const [showFormModal, setShowFormModal] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editingEventId, setEditingEventId] = useState(null)
  
  // Form input states
  const [formTitle, setFormTitle] = useState('')
  const [formTime, setFormTime] = useState('09:00')
  const [formLocation, setFormLocation] = useState('')
  const [formCategory, setFormCategory] = useState('work')
  const [formDescription, setFormDescription] = useState('')
  const [formTags, setFormTags] = useState('')
  
  // JSON Editor state
  const [jsonText, setJsonText] = useState(JSON.stringify(initialEventsData, null, 2))
  const [jsonError, setJsonError] = useState(null)
  const [jsonSuccessMsg, setJsonSuccessMsg] = useState(false)

  // Update jsonText whenever events changes (except if we just updated events from raw JSON)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setJsonText(JSON.stringify(events, null, 2))
    setJsonError(null)
  }, [events])

  // Synchronize year/month dropdown selections when currentMonth changes
  const currentYear = currentMonth.getFullYear()
  const currentMonthNum = currentMonth.getMonth()

  // Year & Month array options
  const years = Array.from({ length: 11 }, (_, i) => 2020 + i)
  const months = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ]

  // Month navigation handlers
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentYear, currentMonthNum - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentYear, currentMonthNum + 1, 1))
  }

  const handleYearChange = (e) => {
    setCurrentMonth(new Date(parseInt(e.target.value), currentMonthNum, 1))
  }

  const handleMonthChange = (e) => {
    setCurrentMonth(new Date(currentYear, parseInt(e.target.value), 1))
  }

  // Get Calendar days grid
  const getCalendarDays = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    
    // First day of current month
    const firstDayOfMonth = new Date(year, month, 1)
    // Day of the week for the first day (0 = Sunday, 6 = Saturday)
    const startDayOfWeek = firstDayOfMonth.getDay()
    
    // Total days in current month
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate()
    // Total days in previous month
    const totalDaysInPrevMonth = new Date(year, month, 0).getDate()
    
    const dayCells = []
    
    // Previous month filler days
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month - 1, totalDaysInPrevMonth - i)
      dayCells.push({
        date: prevDate,
        isOutside: true,
        dateString: formatDateStr(prevDate)
      })
    }
    
    // Current month days
    for (let i = 1; i <= totalDaysInMonth; i++) {
      const currDate = new Date(year, month, i)
      dayCells.push({
        date: currDate,
        isOutside: false,
        dateString: formatDateStr(currDate)
      })
    }
    
    // Next month filler days to complete the 6-row grid (42 cells)
    const remainingCells = 42 - dayCells.length
    for (let i = 1; i <= remainingCells; i++) {
      const nextDate = new Date(year, month + 1, i)
      dayCells.push({
        date: nextDate,
        isOutside: true,
        dateString: formatDateStr(nextDate)
      })
    }
    
    return dayCells
  }

  // Utility to convert Date object to YYYY-MM-DD string
  const formatDateStr = (dateObj) => {
    const y = dateObj.getFullYear()
    const m = String(dateObj.getMonth() + 1).padStart(2, '0')
    const d = String(dateObj.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }

  // Event handlers for modifying event records
  const handleOpenAddModal = () => {
    setIsEditing(false)
    setFormTitle('')
    setFormTime('09:00')
    setFormLocation('')
    setFormCategory('work')
    setFormDescription('')
    setFormTags('')
    setShowFormModal(true)
  }

  const handleOpenEditModal = (eventItem) => {
    setIsEditing(true)
    setEditingEventId(eventItem.id)
    setFormTitle(eventItem.title)
    setFormTime(eventItem.time)
    setFormLocation(eventItem.location || '')
    setFormCategory(eventItem.category)
    setFormDescription(eventItem.description || '')
    setFormTags(eventItem.tags ? eventItem.tags.join(', ') : '')
    setShowFormModal(true)
  }

  const handleSaveEvent = (e) => {
    e.preventDefault()
    if (!formTitle.trim()) return

    const parsedTags = formTags
      ? formTags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
      : []

    const eventPayload = {
      id: isEditing ? editingEventId : Date.now(),
      title: formTitle.trim(),
      time: formTime,
      location: formLocation.trim(),
      category: formCategory,
      description: formDescription.trim(),
      tags: parsedTags
    }

    const updatedEvents = { ...events }

    if (isEditing) {
      // Find and replace the existing event
      const dayEvents = updatedEvents[selectedDateStr] || []
      updatedEvents[selectedDateStr] = dayEvents.map(ev => 
        ev.id === editingEventId ? eventPayload : ev
      )
    } else {
      // Add new event
      if (!updatedEvents[selectedDateStr]) {
        updatedEvents[selectedDateStr] = []
      }
      updatedEvents[selectedDateStr] = [...updatedEvents[selectedDateStr], eventPayload].sort((a, b) => 
        a.time.localeCompare(b.time)
      )
    }

    updateEventsAndPersist(updatedEvents)
    setShowFormModal(false)
  }

  const handleDeleteEvent = (eventId) => {
    const updatedEvents = { ...events }
    const dayEvents = updatedEvents[selectedDateStr] || []
    
    const filtered = dayEvents.filter(ev => ev.id !== eventId)
    
    if (filtered.length === 0) {
      delete updatedEvents[selectedDateStr]
    } else {
      updatedEvents[selectedDateStr] = filtered
    }
    
    updateEventsAndPersist(updatedEvents)
  }

  // JSON Management
  const handleApplyJson = () => {
    try {
      const parsed = JSON.parse(jsonText)
      
      // Basic validation
      if (typeof parsed !== 'object' || parsed === null) {
        throw new Error('JSON 루트는 객체(Object)여야 합니다.')
      }

      for (const dateKey in parsed) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
          throw new Error(`날짜 키는 'YYYY-MM-DD' 형식이어야 합니다. 잘못된 키: "${dateKey}"`)
        }
        if (!Array.isArray(parsed[dateKey])) {
          throw new Error(`"${dateKey}"의 값은 이벤트 배열이어야 합니다.`)
        }
        for (const ev of parsed[dateKey]) {
          if (!ev.id || !ev.title || !ev.time || !ev.category) {
            throw new Error(`이벤트 필수 항목(id, title, time, category)이 누락되었습니다. 날짜: "${dateKey}"`)
          }
        }
      }

      updateEventsAndPersist(parsed)
      setJsonError(null)
      setJsonSuccessMsg(true)
      setTimeout(() => setJsonSuccessMsg(false), 2000)
    } catch (err) {
      setJsonError(err.message)
      setJsonSuccessMsg(false)
    }
  }

  const handleResetJson = () => {
    if (window.confirm('기초 데이터로 초기화하시겠습니까? 추가된 일정은 삭제됩니다.')) {
      updateEventsAndPersist(initialEventsData)
      setJsonText(JSON.stringify(initialEventsData, null, 2))
      setJsonError(null)
    }
  }

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonText)
      .then(() => {
        alert('JSON 코드가 클립보드에 복사되었습니다!')
      })
      .catch(err => {
        console.error('복사 실패:', err)
      })
  }

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(jsonText)
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute("href", dataStr)
    downloadAnchor.setAttribute("download", "events.json")
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
  }

  // Filtering calculations
  const calendarDays = getCalendarDays()
  
  // Format the display title of the selected date (e.g. "2026년 6월 17일")
  const getSelectedDateDisplayLabel = () => {
    const parts = selectedDateStr.split('-')
    if (parts.length !== 3) return ''
    return `${parts[0]}년 ${parseInt(parts[1])}월 ${parseInt(parts[2])}일`
  }

  // Get active events for the selected day, taking active category filters into account
  const getSelectedDayEvents = () => {
    const dayEvents = events[selectedDateStr] || []
    if (filterCategory === 'all') return dayEvents
    return dayEvents.filter(ev => ev.category === filterCategory)
  }

  const selectedDayEvents = getSelectedDayEvents()

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="app-header">
        <div className="app-title-group">
          <h1>Calendar & Detailed JSON Dashboard</h1>
          <span className="app-subtitle">JSON 파일 기반의 하이브리드 일정 관리 대시보드</span>
        </div>
        <div className="header-actions">
          <button 
            className={`btn ${activeTab === 'details' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('details')}
          >
            <Icons.CalendarIcon />
            상세 일정 보기
          </button>
          <button 
            className={`btn ${activeTab === 'json' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('json')}
          >
            <Icons.Code />
            JSON 소스 편집
          </button>
        </div>
      </header>

      {/* Main Workspace Split Grid */}
      <main className="workspace">
        
        {/* Left Panel: Calendar */}
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Icons.CalendarIcon />
              캘린더
            </h2>
            
            <div className="calendar-nav">
              {/* Month/Year selector dropdowns */}
              <div className="year-month-dropdowns">
                <div className="select-wrapper">
                  <select value={currentYear} onChange={handleYearChange}>
                    {years.map(y => (
                      <option key={y} value={y}>{y}년</option>
                    ))}
                  </select>
                </div>
                <div className="select-wrapper">
                  <select value={currentMonthNum} onChange={handleMonthChange}>
                    {months.map((m, idx) => (
                      <option key={idx} value={idx}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button className="nav-btn" onClick={handlePrevMonth} title="이전 달">
                <Icons.ChevronLeft />
              </button>
              <button className="nav-btn" onClick={handleNextMonth} title="다음 달">
                <Icons.ChevronRight />
              </button>
            </div>
          </div>

          <div className="panel-body">
            {/* Category filtering chips */}
            <div className="category-filters">
              <button 
                className={`filter-chip ${filterCategory === 'all' ? 'active all' : ''}`}
                onClick={() => setFilterCategory('all')}
              >
                전체 ({Object.values(events).flat().length})
              </button>
              <button 
                className={`filter-chip ${filterCategory === 'work' ? 'active work' : ''}`}
                onClick={() => setFilterCategory('work')}
              >
                <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-work)' }}></span>
                업무 ({Object.values(events).flat().filter(e => e.category === 'work').length})
              </button>
              <button 
                className={`filter-chip ${filterCategory === 'study' ? 'active study' : ''}`}
                onClick={() => setFilterCategory('study')}
              >
                <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-study)' }}></span>
                학습 ({Object.values(events).flat().filter(e => e.category === 'study').length})
              </button>
              <button 
                className={`filter-chip ${filterCategory === 'health' ? 'active health' : ''}`}
                onClick={() => setFilterCategory('health')}
              >
                <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-health)' }}></span>
                건강 ({Object.values(events).flat().filter(e => e.category === 'health').length})
              </button>
              <button 
                className={`filter-chip ${filterCategory === 'personal' ? 'active personal' : ''}`}
                onClick={() => setFilterCategory('personal')}
              >
                <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-personal)' }}></span>
                개인 ({Object.values(events).flat().filter(e => e.category === 'personal').length})
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
              {['일', '월', '화', '수', '목', '금', '토'].map((day, idx) => (
                <div key={day} className={`weekday-header ${idx === 0 ? 'sun' : idx === 6 ? 'sat' : ''}`}>
                  {day}
                </div>
              ))}

              {calendarDays.map((cell, idx) => {
                const dayEvents = events[cell.dateString] || []
                
                // Dots filtered by selected category filter
                const filteredDayEvents = filterCategory === 'all' 
                  ? dayEvents
                  : dayEvents.filter(e => e.category === filterCategory)

                const isToday = cell.dateString === formatDateStr(new Date())
                const isSelected = cell.dateString === selectedDateStr
                const cellDayOfWeek = cell.date.getDay()
                const dayClass = cellDayOfWeek === 0 ? 'sun' : cellDayOfWeek === 6 ? 'sat' : ''

                return (
                  <div
                    key={idx}
                    className={`calendar-day ${cell.isOutside ? 'outside' : ''} ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${dayClass}`}
                    onClick={() => setSelectedDateStr(cell.dateString)}
                  >
                    <span className="day-number">{cell.date.getDate()}</span>
                    
                    {/* Event Dots indicator */}
                    {filteredDayEvents.length > 0 && (
                      <div className="event-dots">
                        {filteredDayEvents.slice(0, 3).map((ev) => (
                          <span 
                            key={ev.id} 
                            className={`dot ${ev.category}`}
                            title={ev.title}
                          />
                        ))}
                        {filteredDayEvents.length > 3 && (
                          <span className="dot-plus" style={{ fontSize: '9px', fontWeight: 'bold', color: isSelected ? '#fff' : 'var(--text-muted)' }}>
                            +{filteredDayEvents.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Right Panel: Tab content (Details or JSON editor) */}
        <section className="panel">
          
          {/* Tab Headers */}
          <div className="tab-container">
            <button 
              className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              상세 일정 ({getSelectedDayEvents().length})
            </button>
            <button 
              className={`tab-btn ${activeTab === 'json' ? 'active' : ''}`}
              onClick={() => setActiveTab('json')}
            >
              JSON 파일 데이터 ({Object.keys(events).length}일 기록됨)
            </button>
          </div>

          <div className="panel-body">
            {activeTab === 'details' ? (
              /* DETAIL TAB */
              <div className="calendar-container">
                <div className="selected-date-title">
                  <h3>{getSelectedDateDisplayLabel()}</h3>
                  <button className="btn btn-primary" onClick={handleOpenAddModal}>
                    <Icons.Plus />
                    일정 추가
                  </button>
                </div>

                {selectedDayEvents.length === 0 ? (
                  <div className="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                      <path d="M16 2v4M8 2v4M3 10h18M8 14h8M8 18h5"/>
                    </svg>
                    <p>등록된 일정이 없습니다.</p>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                      상단 우측의 '일정 추가' 버튼을 눌러 일정을 등록해보세요.
                    </span>
                  </div>
                ) : (
                  <div className="events-list">
                    {selectedDayEvents.map((ev) => (
                      <div key={ev.id} className={`event-card ${ev.category}`}>
                        <div className="event-card-header">
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span className={`badge badge-${ev.category}`}>
                              {ev.category === 'work' ? '업무' : ev.category === 'study' ? '학습' : ev.category === 'health' ? '건강' : '개인'}
                            </span>
                            <h4 className="event-card-title">{ev.title}</h4>
                          </div>
                          <div className="event-actions">
                            <button 
                              className="action-icon-btn" 
                              onClick={() => handleOpenEditModal(ev)}
                              title="일정 수정"
                            >
                              <Icons.Edit />
                            </button>
                            <button 
                              className="action-icon-btn delete-btn" 
                              onClick={() => handleDeleteEvent(ev.id)}
                              title="일정 삭제"
                            >
                              <Icons.Trash />
                            </button>
                          </div>
                        </div>

                        <div className="event-meta">
                          <div className="meta-item">
                            <Icons.Clock />
                            <span>{ev.time}</span>
                          </div>
                          {ev.location && (
                            <div className="meta-item">
                              <Icons.MapPin />
                              <span>{ev.location}</span>
                            </div>
                          )}
                        </div>

                        {ev.description && (
                          <p className="event-description">{ev.description}</p>
                        )}

                        {ev.tags && ev.tags.length > 0 && (
                          <div className="event-tags">
                            {ev.tags.map((tag, i) => (
                              <span key={i} className="tag-item">#{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* JSON TAB */
              <div className="json-editor-container">
                <div className="json-actions-bar">
                  <div className={`json-status ${jsonError ? 'error' : 'success'}`}>
                    <span className={`indicator-dot ${jsonError ? 'error' : 'success'}`} />
                    {jsonError ? 'JSON 문법 요류 감지됨' : 'JSON 동기화 상태: 정상'}
                  </div>

                  <div className="json-buttons">
                    <button className="btn btn-secondary" onClick={handleResetJson} title="기본값으로 복원">
                      <Icons.Reset />
                      초기화
                    </button>
                    <button className="btn btn-secondary" onClick={handleCopyJson} title="JSON 코드 클립보드 복사">
                      <Icons.Copy />
                      복사
                    </button>
                    <button className="btn btn-secondary" onClick={handleDownloadJson} title="JSON 파일 다운로드">
                      <Icons.Download />
                      내보내기
                    </button>
                    <button className="btn btn-primary" onClick={handleApplyJson} style={{ padding: '6px 12px' }}>
                      <Icons.Check />
                      변경 사항 적용
                    </button>
                  </div>
                </div>

                <div className="json-textarea-wrapper">
                  <textarea
                    className="json-textarea"
                    value={jsonText}
                    onChange={(e) => {
                      setJsonText(e.target.value)
                      setJsonError(null)
                    }}
                    placeholder="이벤트 JSON 데이터를 입력하세요..."
                    spellCheck="false"
                  />
                  {jsonError && (
                    <div className="json-error-banner">
                      <Icons.Warning />
                      <span>{jsonError}</span>
                    </div>
                  )}
                  {jsonSuccessMsg && (
                    <div className="json-error-banner" style={{ backgroundColor: 'var(--color-health-bg)', borderColor: 'var(--color-health-border)', color: 'var(--color-health)' }}>
                      <Icons.Check />
                      <span>JSON 데이터가 성공적으로 반영되었습니다!</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Add / Edit Form Modal Dialog */}
      {showFormModal && (
        <div className="modal-overlay" onClick={() => setShowFormModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{isEditing ? '일정 수정하기' : `${getSelectedDateDisplayLabel()} 일정 추가`}</h3>
              <button className="close-btn" onClick={() => setShowFormModal(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSaveEvent}>
              <div className="modal-body">
                {/* Title */}
                <div className="form-group">
                  <label htmlFor="title">일정 제목 <span style={{ color: 'var(--color-personal)' }}>*</span></label>
                  <input
                    id="title"
                    type="text"
                    className="form-control"
                    placeholder="일정명을 입력하세요"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    required
                    autoFocus
                  />
                </div>

                {/* Time & Location side by side */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '12px' }}>
                  <div className="form-group">
                    <label htmlFor="time">시간</label>
                    <input
                      id="time"
                      type="time"
                      className="form-control"
                      value={formTime}
                      onChange={(e) => setFormTime(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="location">장소</label>
                    <input
                      id="location"
                      type="text"
                      className="form-control"
                      placeholder="예: 회의실 A, 집"
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                    />
                  </div>
                </div>

                {/* Category selectors */}
                <div className="form-group">
                  <label>분류</label>
                  <div className="category-selector">
                    <div 
                      className={`category-option ${formCategory === 'work' ? 'selected work' : ''}`}
                      onClick={() => setFormCategory('work')}
                    >
                      <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-work)' }} />
                      업무
                    </div>
                    <div 
                      className={`category-option ${formCategory === 'study' ? 'selected study' : ''}`}
                      onClick={() => setFormCategory('study')}
                    >
                      <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-study)' }} />
                      학습
                    </div>
                    <div 
                      className={`category-option ${formCategory === 'health' ? 'selected health' : ''}`}
                      onClick={() => setFormCategory('health')}
                    >
                      <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-health)' }} />
                      건강
                    </div>
                    <div 
                      className={`category-option ${formCategory === 'personal' ? 'selected personal' : ''}`}
                      onClick={() => setFormCategory('personal')}
                    >
                      <span className="filter-chip-color" style={{ backgroundColor: 'var(--color-personal)' }} />
                      개인
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="form-group">
                  <label htmlFor="description">설명</label>
                  <textarea
                    id="description"
                    className="form-control"
                    placeholder="일정에 대한 상세 설명을 입력하세요"
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                  />
                </div>

                {/* Tags */}
                <div className="form-group">
                  <label htmlFor="tags">태그 (쉼표로 구분)</label>
                  <input
                    id="tags"
                    type="text"
                    className="form-control"
                    placeholder="예: 개발, 미팅, 중요"
                    value={formTags}
                    onChange={(e) => setFormTags(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowFormModal(false)}>취소</button>
                <button type="submit" className="btn btn-primary">저장하기</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
