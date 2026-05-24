"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

import multiMonthPlugin from "@fullcalendar/multimonth"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import timeGridPlugin from "@fullcalendar/timegrid"
import interactionPlugin from "@fullcalendar/interaction"
import listPlugin from "@fullcalendar/list"
import { DateSelectArg, EventContentArg } from "@fullcalendar/core/index.js"

import axios from "axios"

import { formatDate } from "@/lib/formatDate"
import { Toaster } from "@/components/ui/sonner"

import { CalendarProps } from "./Calendar.types"

export function Calendar(props: CalendarProps) {
  const { companies, events } = props
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [onSaveEvent, setonSaveEvent] = useState(false)
  const [selectedItem, setSelectedItem] = useState<DateSelectArg>()
  const [newEvent, setnewEvent] = useState({
    eventName: "",
    companiesSelected: {
      name: "",
      id: "",
    },
  })

  const handleDateClick = async (selected: DateSelectArg) => {
    setOpen(true)
    setSelectedItem(selected)
  }

  const handleEventClick = () => {
    console.log("event")
  } 

  return (
    <div>
      <div className="gap-x-3 md:flex">
        <div className="relative w-50">
          <div className="absolute top-0 left-0 h-full w-full overflow-auto">
            {events.map((currentEvent) => (
              <div
                key={currentEvent.id}
                className="mb-2 rounded-lg bg-slate-200 p-4 shadow-md dark:bg-background"
              >
                <p className="font-bold">{currentEvent.title}</p>
                <p>{formatDate(currentEvent.start)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="calendar-container flex-1">
          <FullCalendar
            plugins={[
              dayGridPlugin,
              timeGridPlugin,
              interactionPlugin,
              listPlugin,
              multiMonthPlugin,
            ]}
            headerToolbar={{
                left: "prev, next today",
                center: "title",
                right: "timeGridDay,timeGridWeek,dayGridMonth,multiMonthYear,listMonth"
            }}
            height="80vh"
            initialView="dayGridMonth"
            weekends={false}
            events={events}
            eventContent={renderEventContent}
            editable={true}
            selectable={true}
            selectMirror={true}
            select={handleDateClick}
            eventClick={handleEventClick}
          />
        </div>
      </div>
    </div>
  )
}

function renderEventContent(eventInfo: EventContentArg) {
    return (
        <div className="bg-slate-200 dark:bg-background w-full p-1">
            <i>{eventInfo.event.title}</i>
        </div>
    )
}
