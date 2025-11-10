using AStarAttendance.DAL.Repositories;
using AStarAttendance.Domain.Entities.Student.StudentEvent;

namespace AStarAttendance.Domain.DAL
{
    public interface IStudentChronologyRepository
    {
        Task<IEnumerable<StudentEvent>> Get(IUnitOfWork unitOfWork, StudentEventQuery query);
    }
}
