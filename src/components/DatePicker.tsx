"use client"

import { useState } from "react"
import { format } from "date-fns"
import { ChevronDownIcon, LucideCalendar } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

type DatePickerProps = {
    id: string;
    name: string;
    defaultValue: string | undefined;
}

export function DatePicker({ id, name, defaultValue }: DatePickerProps) {
    const [date, setDate] = useState<Date | undefined>(defaultValue ? new Date(defaultValue) : new Date());

    const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

    return (
        <Popover>
            <PopoverTrigger id={id} asChild>
                <Button
                    variant="outline"
                    data-empty={!date}
                    className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                >
                    <LucideCalendar />
                    {formattedDate}
                    <ChevronDownIcon />
                    <input type="hidden" name={name} value={formattedDate} />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    defaultMonth={date}
                />
            </PopoverContent>
        </Popover>
    )
}

