import { create } from "zustand";

export interface Course {
  id: string;
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: string;
  dropped?: boolean;
}

interface CourseState {
  courses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
}
export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [
    { id: "1", code: "10301211", nameTH: "คณิตศาสตร์สำหรับวิทยาการคอมพิวเตอร์", nameEN: "Mathematics for Computer Science", credit: 3, teacher: "อ.พยุงศักษ์", grade: "A", dropped: false },
    { id: "2", code: "10301222 ", nameTH: "โครงสร้างข้อมูลและอัลกอริทึม", nameEN: "Data Structure and Algorithm", credit: 3, teacher: "อ.ปวีณ", grade: "B+", dropped: false },
    { id: "3", code: " 10301223", nameTH: "ฐานข้อมูลโครงสร้างเชิงสัมพันธ์", nameEN: "Structure Relational Database", credit: 3, teacher: "อ.อรรถวิท", grade: "A", dropped: false },
    { id: "4", code: " 10301225 ", nameTH: "วิศวกรรมซอฟต์แวร์", nameEN: "Software Engineering", credit: 3, teacher: "อ.สมนึก", grade: "A", dropped: false },
    { id: "5", code: " 10301231 ", nameTH: "เว็บเทคโนโลยี", nameEN: "Web Technology", credit: 3, teacher: "อ.อรรถวิท", grade: "A", dropped: false },
  ],




  addCourse: (course) =>
    set((state) => ({
      courses: [...state.courses, { ...course, dropped: false }],
    })),

  dropCourse: (id) =>
    set((state) => ({
      courses: state.courses.map((c) =>
        c.id === id ? { ...c, dropped: true } : c
      ),
    })),
}));
