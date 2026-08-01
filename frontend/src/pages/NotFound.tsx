import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen ultraman-bg md:pl-64 pt-14 md:pt-0 items-center justify-center">
      <div className="text-center relative z-10">
        <div className="text-6xl mb-4 float-anim">🌌</div>
        <h1 className="font-bold text-4xl text-primary mb-3">迷失在光之宇宙</h1>
        <p className="text-muted-foreground text-lg mb-6">这个页面好像被怪兽藏起来了！</p>
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold inline-block hover:opacity-90 active:scale-95 transition-all">
          ← 返回光之工作台
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
