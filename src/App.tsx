import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
import CourseDrop from "./components/CourseDrop";
import "./index.css"; //

export default function App() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-6">ระบบถอนรายวิชา</h1>
      <div className="max-w-3xl mx-auto grid gap-4">
        <CourseList />
        <CourseForm />
        <CourseDrop />
      </div>
    </div>
  );
}
