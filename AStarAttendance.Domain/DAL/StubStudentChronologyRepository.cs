using AStarAttendance.DAL.Repositories;
using AStarAttendance.Domain.Entities.Student;
using AStarAttendance.Domain.Entities.Student.StudentEvent;

namespace AStarAttendance.Domain.DAL
{
    public class StubStudentChronologyRepository : IStudentChronologyRepository
    {
        private static int _eventIdIncrementor = 0;

        public static int GetEventId()
        {
            _eventIdIncrementor++;
            return _eventIdIncrementor; 
        }

        public Task<IEnumerable<StudentEvent>> Get(IUnitOfWork unitOfWork, StudentEventQuery query)
        {
            var result = unitOfWork.StudentChronology
                .Where(x => query.SchoolId is null || x.SchoolId == query.SchoolId)
                .Where(x => query.StudentId is null || x.StudentId == query.StudentId.StudentId)
                .Where(x => query.EventId is null || x.Id == query.EventId.EventId);

            return Task.FromResult(result.Select(ToDomain));
        }

        private StudentEvent ToDomain(StudentEventDatabaseRecord databaseRecord)
        {
            var student = new StudentIdentifier(databaseRecord.StudentId, databaseRecord.SchoolId);

            var eventIdentity = new StudentEventIdentity()
            {
                Student = student,
                EventId = databaseRecord.Id!.Value, // This is never expected to be null when coming from the database
            };

            var result = new StudentEvent
            {
                Identity = eventIdentity,
                StudentIdentifier = student,
                EventType = (StudentEventEnum)databaseRecord.EventType,
                Date = databaseRecord.Date,
                UserName = databaseRecord.UserName,
                PercentageAttendanceToDate = databaseRecord.PercentageAttendanceAtTimeOfEvent,
                Comment = databaseRecord.Comment,
                ActionId = databaseRecord.ActionId,
                HasDocument = databaseRecord.HasDocument,
                DateCreated = databaseRecord.DateAdded,
                Status = (StudentEventStatus)databaseRecord.Status,
                PreviousVersion = null, // Will be populated by the caller if needed
                DateDeleted = databaseRecord.DateDeleted,
                DeletedBy = databaseRecord.DeletedBy,
            };

            return result;
        }
    }
}
