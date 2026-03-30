import { BookOpen, Users, GraduationCap, Wrench, UserCheck } from 'lucide-react'
import type { InfoSOP } from '@/types'

interface InfoSectionProps {
  data: InfoSOP
}

export default function InfoSection({ data }: InfoSectionProps) {
  return (
    <div className="layer-card layer-info p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-info/20">
          <BookOpen className="w-5 h-5 text-info" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">信息层 · 学习 SOP</h3>
          <p className="text-xs text-muted-foreground">系统化的信息获取路径，告别碎片搜索</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Books */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-info" />
            推荐书籍
          </h4>
          <div className="space-y-2">
            {data.books.map((book) => (
              <div key={book.title} className="p-3 rounded-lg bg-background/20 border border-border/20">
                <p className="text-sm font-medium text-foreground">{book.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{book.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Communities */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-info" />
            社区与圈子
          </h4>
          <div className="space-y-2">
            {data.communities.map((community) => (
              <div key={community.name} className="p-3 rounded-lg bg-background/20 border border-border/20 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{community.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{community.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Courses */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-info" />
            推荐课程
          </h4>
          <div className="space-y-2">
            {data.courses.map((course) => (
              <div key={course.name} className="p-3 rounded-lg bg-background/20 border border-border/20">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-foreground">{course.name}</p>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-info/10 text-info border border-info/20">
                    {course.platform}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{course.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-info" />
            必备工具
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.tools.map((tool) => (
              <div key={tool.name} className="p-3 rounded-lg bg-background/20 border border-border/20">
                <p className="text-sm font-medium text-foreground">{tool.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* People to follow */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-info" />
            值得关注的人
          </h4>
          <div className="space-y-2">
            {data.people.map((person) => (
              <div key={person.name} className="p-3 rounded-lg bg-background/20 border border-border/20 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold bg-info/20 text-info shrink-0">
                  {person.name[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{person.name} · <span className="text-muted-foreground font-normal">{person.role}</span></p>
                  <p className="text-xs text-muted-foreground mt-0.5">{person.why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}