using AStarAttendance.Domain.Entities.Student;
using AStarAttendance.Domain.Entities.Student.StudentEvent;
using AStarAttendance.Web.Extensions;

namespace AStarAttendance.Web.Models.Api.Schools.Students.Events
{
    public record class StudentEventModel
    {
        public required int Id { get; init; }
        public required StudentIdentifier Student { get; init; }
        public required StudentEventEnum EventType { get; init; }
        public required DateTime OccurredAt { get; init; }
        public required string CreatedBy { get; init; }
        public required DateTime CreatedAt { get; init; }
        public required double AttendancePercentageAtTimeOfEvent { get; init; }
        public required string Title { get; init; }
        public required string Comment { get; init; }
        public required bool HasDocument { get; init; }
        public required StudentEventStatus Status { get; init; }
        public required StudentEventModel? PreviousVersion { get; init; }
        public required DateTime? DeletedAt { get; init; }
        public required string? DeletedBy { get; init; }
        public required bool IsEditable { get; init; }
        public required bool IsDeleteable { get; init; }

        public static StudentEventModel FromDomain(StudentEvent domainEvent)
        {
            return new()
            {
                Id = domainEvent.Identity!.EventId,
                Student = domainEvent.StudentIdentifier,
                EventType = domainEvent.EventType,
                OccurredAt = domainEvent.Date,
                CreatedBy = domainEvent.UserName,
                CreatedAt = domainEvent.DateCreated,
                AttendancePercentageAtTimeOfEvent = domainEvent.PercentageAttendanceToDate,
                Title = domainEvent.EventType.DisplayName(),
                Comment = domainEvent.Comment,
                HasDocument = domainEvent.HasDocument,
                Status = domainEvent.Status,
                PreviousVersion = domainEvent.PreviousVersion is not null
                    ? FromDomain(domainEvent.PreviousVersion)
                    : null,
                DeletedAt = domainEvent.DateDeleted,
                DeletedBy = domainEvent.DeletedBy,
                IsEditable = domainEvent.IsEditable,
                IsDeleteable = domainEvent.IsDeleteable,
            };
        }
    }

    public record class StudentEventPatchModel
    {
        public string? Comment { get; init; }
    }
}
