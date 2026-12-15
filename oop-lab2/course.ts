class Course {
  private capacity = 30;
  private enrolledStudents: string[] = [];
  private registrationOpen = true;

  enroll(student: string): boolean {
    if (!this.registrationOpen) {
      return false;
    }
    if (this.enrolledStudents.length >= this.capacity) {
      return false;
    }
    if (this.enrolledStudents.includes(student)) {
      return false;
    }
    this.enrolledStudents.push(student);
    return true;
  }

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  withdraw(student: string): boolean {
    const pos = this.enrolledStudents.indexOf(student);
    if (pos === -1) {
      return false;
    }
    this.enrolledStudents.splice(pos, 1);
    return true;
  }

  getEnrollmentCount(): number {
    return this.enrolledStudents.length;
  }
}

const oop = new Course();
const databases = new Course();

oop.enroll("Awa");
oop.enroll("Mamadou");
databases.enroll("Fatou");

console.log("OOP count:", oop.getEnrollmentCount());
console.log("Databases count:", databases.getEnrollmentCount());
console.log("Duplicate enroll:", oop.enroll("Awa"));

console.log("Withdraw Mamadou:", oop.withdraw("Mamadou"));
console.log("Withdraw again:", oop.withdraw("Mamadou"));

// Refactored Tell, Don't Ask caller (Part 5):
const student = "Ibrahima";
oop.enroll(student);
console.log("OOP count after Ibrahima:", oop.getEnrollmentCount());

oop.closeRegistration();
console.log("Enroll while closed:", oop.enroll("Ousmane"));
