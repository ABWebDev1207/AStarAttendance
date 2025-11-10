using AStarAttendance.Domain.DAL;
using AStarAttendance.Domain.Entities.Student;
using AStarAttendance.Domain.Entities.Student.StudentEvent;

namespace AStarAttendance.Domain.Services.Students
{
    public class StudentEventService(
        IUnitOfWorkFactory unitOfWorkFactory,
        IStudentChronologyRepository studentChronologyRepository) : IStudentEventService
    {
        private const string CURRENT_USER = "Charlie Benson";

        /// <summary>
        /// All event types that result in a student now being monitored at a stage (not recommendations)
        /// </summary>
        public static readonly StudentEventEnum[] MovedToStageEventTypes =
        [
            StudentEventEnum.MovedToStageOne,
            StudentEventEnum.MovedToStageTwo,
            StudentEventEnum.MovedToStageThree,
            StudentEventEnum.MovedToStageFour,
            StudentEventEnum.MovedToStageZero,
            StudentEventEnum.BulkResetStageZero,
            StudentEventEnum.BulkResetStageOne,
            StudentEventEnum.BulkResetStageTwo,
        ];

        public static readonly StudentEventEnum[] HomeVisitEventTypes =
        [
            StudentEventEnum.VisitAssigned,
            StudentEventEnum.VisitOutcomeRecordedNoReply,
            StudentEventEnum.VisitOutcomeRecordedCompleteWithNotes,
            StudentEventEnum.VisitOutcomeRecordedWithUrgentInfo,
            StudentEventEnum.VisitOutcomeRecordedFailedContact,
        ];

        public static readonly StudentEventEnum[] MisCommentEventTypes =
        [
            StudentEventEnum.MISCommentAM,
            StudentEventEnum.MISCommentPM,
        ];

        public async Task<IEnumerable<StudentEvent>> Get(StudentEventQuery query)
        {
            using var unitOfWork = unitOfWorkFactory.Create();

            var result = await studentChronologyRepository.Get(unitOfWork, query);

            unitOfWork.Commit();

            return result;
        }

        public async Task<StudentEvent> Edit(int schoolId, int studentId, int eventId, string newComment)
        {
            using var unitOfWork = unitOfWorkFactory.Create();

            // Fetch the current event
            var eventIdentity = new StudentEventIdentity
            {
                Student = new StudentIdentifier(studentId, schoolId),
                EventId = eventId
            };
            var query = new StudentEventQuery(eventIdentity);
            var currentEvents = await studentChronologyRepository.Get(unitOfWork, query);
            var currentEvent = currentEvents.FirstOrDefault();

            if (currentEvent is null)
                throw new InvalidOperationException($"Event with ID {eventId} not found");

            if (!currentEvent.IsEditable)
                throw new InvalidOperationException($"Event with ID {eventId} is not editable");

            // Mark the current event as replaced
            currentEvent.Status = StudentEventStatus.Replaced;

            // Create a new event with the updated comment
            var newEvent = new StudentEvent
            {
                StudentIdentifier = currentEvent.StudentIdentifier,
                UserName = CURRENT_USER,
                EventType = currentEvent.EventType,
                Date = currentEvent.Date,
                PercentageAttendanceToDate = currentEvent.PercentageAttendanceToDate,
                Comment = newComment,
                ActionId = currentEvent.ActionId,
                HasDocument = currentEvent.HasDocument,
                DateCreated = DateTime.UtcNow,
                Status = StudentEventStatus.Active,
                PreviousVersion = currentEvent,
                DateDeleted = null,
                DeletedBy = null,
            };

            // Add both events to the unit of work
            unitOfWork.StudentChronology.Add(new StudentEventDatabaseRecord
            {
                Id = null, // Will be assigned by the repository
                StudentId = currentEvent.StudentIdentifier.StudentId,
                SchoolId = currentEvent.StudentIdentifier.SchoolId,
                EventType = (int)currentEvent.EventType,
                Date = currentEvent.Date,
                UserName = currentEvent.UserName,
                Comment = currentEvent.Comment,
                ActionId = currentEvent.ActionId,
                HasDocument = currentEvent.HasDocument,
                PercentageAttendanceAtTimeOfEvent = currentEvent.PercentageAttendanceToDate,
                DateAdded = currentEvent.DateCreated,
                Status = (int)StudentEventStatus.Replaced,
                PreviousVersionId = null,
                DateDeleted = null,
                DeletedBy = null,
            });

            unitOfWork.StudentChronology.Add(new StudentEventDatabaseRecord
            {
                Id = null, // Will be assigned by the repository
                StudentId = newEvent.StudentIdentifier.StudentId,
                SchoolId = newEvent.StudentIdentifier.SchoolId,
                EventType = (int)newEvent.EventType,
                Date = newEvent.Date,
                UserName = newEvent.UserName,
                Comment = newEvent.Comment,
                ActionId = newEvent.ActionId,
                HasDocument = newEvent.HasDocument,
                PercentageAttendanceAtTimeOfEvent = newEvent.PercentageAttendanceToDate,
                DateAdded = newEvent.DateCreated,
                Status = (int)StudentEventStatus.Active,
                PreviousVersionId = currentEvent.Identity?.EventId,
                DateDeleted = null,
                DeletedBy = null,
            });

            unitOfWork.Commit();

            return newEvent;
        }

        public async Task<StudentEvent> Delete(int schoolId, int studentId, int eventId)
        {
            using var unitOfWork = unitOfWorkFactory.Create();

            // Fetch the current event
            var eventIdentity = new StudentEventIdentity
            {
                Student = new StudentIdentifier(studentId, schoolId),
                EventId = eventId
            };
            var query = new StudentEventQuery(eventIdentity);
            var currentEvents = await studentChronologyRepository.Get(unitOfWork, query);
            var currentEvent = currentEvents.FirstOrDefault();

            if (currentEvent is null)
                throw new InvalidOperationException($"Event with ID {eventId} not found");

            if (!currentEvent.IsDeleteable)
                throw new InvalidOperationException($"Event with ID {eventId} is not deletable");

            // Mark the event as deleted
            currentEvent.Status = StudentEventStatus.Deleted;
            currentEvent.DateDeleted = DateTime.UtcNow;
            currentEvent.DeletedBy = CURRENT_USER;

            // Update the event in the unit of work
            var databaseRecord = unitOfWork.StudentChronology.FirstOrDefault(x => x.Id == eventId);
            if (databaseRecord is not null)
            {
                var index = unitOfWork.StudentChronology.IndexOf(databaseRecord);
                unitOfWork.StudentChronology[index] = new StudentEventDatabaseRecord
                {
                    Id = databaseRecord.Id,
                    StudentId = databaseRecord.StudentId,
                    SchoolId = databaseRecord.SchoolId,
                    EventType = databaseRecord.EventType,
                    Date = databaseRecord.Date,
                    UserName = databaseRecord.UserName,
                    Comment = databaseRecord.Comment,
                    ActionId = databaseRecord.ActionId,
                    HasDocument = databaseRecord.HasDocument,
                    PercentageAttendanceAtTimeOfEvent = databaseRecord.PercentageAttendanceAtTimeOfEvent,
                    DateAdded = databaseRecord.DateAdded,
                    Status = (int)StudentEventStatus.Deleted,
                    PreviousVersionId = databaseRecord.PreviousVersionId,
                    DateDeleted = DateTime.UtcNow,
                    DeletedBy = CURRENT_USER,
                };
            }

            unitOfWork.Commit();

            return currentEvent;
        }
    }

}
