using AStarAttendance.Domain.Entities.Student;

namespace AStarAttendance.Web.Models.Students
{
    public record class StudentFileViewModel
    {
        public required Student Student { get; init; }
    }
}
