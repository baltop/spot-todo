import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, Repeat, FolderOpen } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">SpotTodo</h1>
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="ghost">로그인</Button>
            </Link>
            <Link href="/register">
              <Button>시작하기</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            할일 관리,
            <br />
            <span className="text-primary">더 아름답게</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            깔끔하고 직관적인 인터페이스로 일정을 관리하세요.
            <br />
            반복 일정, 카테고리, 마감일까지 한눈에.
          </p>
          <Link href="/register">
            <Button size="lg" className="text-lg px-8">
              무료로 시작하기
            </Button>
          </Link>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <h3 className="text-2xl font-bold text-center mb-12">주요 기능</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<CheckCircle className="w-8 h-8" />}
              title="체크리스트"
              description="간단한 클릭으로 할일을 완료하세요"
            />
            <FeatureCard
              icon={<Calendar className="w-8 h-8" />}
              title="마감일 설정"
              description="중요한 일정을 놓치지 마세요"
            />
            <FeatureCard
              icon={<Repeat className="w-8 h-8" />}
              title="반복 일정"
              description="매일, 매주, 매월 반복되는 일정을 자동으로"
            />
            <FeatureCard
              icon={<FolderOpen className="w-8 h-8" />}
              title="카테고리"
              description="할일을 체계적으로 분류하세요"
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 SpotTodo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 rounded-lg border bg-card text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
        {icon}
      </div>
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
