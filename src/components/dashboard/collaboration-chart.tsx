"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { departments, initiatives } from "@/lib/data"

export default function CollaborationChart() {
  const departmentCounts: { [key: string]: number } = departments.reduce((acc, dept) => ({ ...acc, [dept.name]: 0 }), {});

  initiatives.forEach(initiative => {
    initiative.departmentIds.forEach(deptId => {
      const department = departments.find(d => d.id === deptId);
      if (department) {
        departmentCounts[department.name]++;
      }
    });
  });

  const chartData = Object.entries(departmentCounts).map(([name, count]) => ({
    name: name.split(' ').slice(0,1).join(''), // Abbreviate for chart
    fullName: name,
    initiatives: count,
  }));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Departmental Collaborations</CardTitle>
        <CardDescription>Number of initiatives per department.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis
              dataKey="name"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">
                            Department
                          </span>
                          <span className="font-bold text-foreground">
                            {payload[0].payload.fullName}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">
                            Initiatives
                          </span>
                          <span className="font-bold text-foreground">
                            {payload[0].value}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Bar dataKey="initiatives" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
