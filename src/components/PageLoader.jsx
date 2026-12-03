import { useLocation } from "react-router-dom";
import logo from "../assets/logo-transparent.png";

function SkeletonBlock({ className = "" }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

function SkeletonCards({ count = 3 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <SkeletonBlock className="mb-5 aspect-video w-full rounded-2xl" />
          <SkeletonBlock className="mb-3 h-3 w-1/3 rounded-full" />
          <SkeletonBlock className="mb-4 h-6 w-3/4 rounded-md" />
          <SkeletonBlock className="mb-2 h-3 w-full rounded-full" />
          <SkeletonBlock className="h-3 w-5/6 rounded-full" />
        </div>
      ))}
    </div>
  );
}

function SkeletonPage({ pathname }) {
  if (pathname === "/projects") {
    return (
      <section className="page-section" aria-hidden="true">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full max-w-xl">
              <SkeletonBlock className="mb-5 h-12 w-2/3 rounded-xl" />
              <SkeletonBlock className="mb-2 h-4 w-full rounded-full" />
              <SkeletonBlock className="h-4 w-4/5 rounded-full" />
            </div>
            <SkeletonBlock className="h-24 w-full rounded-2xl lg:max-w-md" />
          </div>
          <SkeletonBlock className="mb-8 h-14 w-full rounded-xl" />
          <SkeletonCards count={6} />
        </div>
      </section>
    );
  }

  if (pathname === "/about") {
    return (
      <section className="page-section" aria-hidden="true">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-3xl">
            <SkeletonBlock className="mx-auto mb-5 h-8 w-32 rounded-full" />
            <SkeletonBlock className="mx-auto mb-5 h-12 w-4/5 rounded-xl" />
            <SkeletonBlock className="mx-auto mb-2 h-4 w-full rounded-full" />
            <SkeletonBlock className="mx-auto h-4 w-3/4 rounded-full" />
          </div>
          <div className="mb-14 grid gap-10 rounded-3xl border border-gray-200 bg-white p-6 sm:p-10 lg:grid-cols-[0.8fr_1.7fr]">
            <SkeletonBlock className="mx-auto size-56 rounded-full sm:size-60" />
            <div>
              <SkeletonBlock className="mb-5 h-8 w-2/3 rounded-lg" />
              <SkeletonBlock className="mb-3 h-4 w-full rounded-full" />
              <SkeletonBlock className="mb-3 h-4 w-full rounded-full" />
              <SkeletonBlock className="mb-8 h-4 w-4/5 rounded-full" />
              <SkeletonBlock className="h-20 w-full rounded-xl" />
            </div>
          </div>
          <SkeletonCards count={3} />
        </div>
      </section>
    );
  }

  if (pathname === "/contact") {
    return (
      <section className="page-section" aria-hidden="true">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-3xl">
            <SkeletonBlock className="mx-auto mb-5 h-8 w-36 rounded-full" />
            <SkeletonBlock className="mx-auto mb-5 h-12 w-4/5 rounded-xl" />
            <SkeletonBlock className="mx-auto mb-2 h-4 w-full rounded-full" />
            <SkeletonBlock className="mx-auto h-4 w-3/4 rounded-full" />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <SkeletonBlock className="min-h-96 rounded-3xl" />
            <SkeletonBlock className="min-h-96 rounded-3xl" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section" aria-hidden="true">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SkeletonBlock className="mx-auto mb-5 h-12 max-w-lg rounded-xl" />
        <SkeletonBlock className="mx-auto mb-3 h-4 max-w-2xl rounded-full" />
        <SkeletonBlock className="mx-auto mb-12 h-4 max-w-xl rounded-full" />
        <SkeletonCards count={3} />
      </div>
    </section>
  );
}

export default function PageLoader() {
  const { pathname } = useLocation();

  if (pathname === "/") {
    return (
      <div className="logo-preloader" role="status" aria-label="Loading homepage">
        <img src={logo} alt="" />
      </div>
    );
  }

  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <SkeletonPage pathname={pathname} />
    </div>
  );
}
