using AStarAttendance.Domain.Entities.Student.StudentEvent;

namespace AStarAttendance.Domain.Services.Students
{
    public interface IStudentEventService
    {
        Task<IEnumerable<StudentEvent>> Get(StudentEventQuery query);
        Task<StudentEvent> Edit(int schoolId, int studentId, int eventId, string newComment);
        Task<StudentEvent> Delete(int schoolId, int studentId, int eventId);
    }
}