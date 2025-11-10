using AStarAttendance.Domain.Exceptions;

namespace AStarAttendance.Domain.Entities.Student.StudentEvent
{
    public class StudentEvent : BaseEntity
    {
        public StudentEventIdentity? Identity { get; init; }

        public required StudentIdentifier StudentIdentifier { get; init; }

        public required string UserName { get; init; }
        public required StudentEventEnum EventType { get; init; }
        public required DateTime Date { get; init; }
        public required double PercentageAttendanceToDate { get; init; }
        public required string Comment { get; set; }
        public int? ActionId { get; set; }
        public required bool HasDocument { get; set; }
        public required DateTime DateCreated { get; init; }
        public required StudentEventStatus Status { get; set; }
        public StudentEvent? PreviousVersion { get; init; }
        public DateTime? DateDeleted { get; set; }
        public string? DeletedBy { get; set; }

        public bool IsEditable =>
            Status == StudentEventStatus.Active &&
            _editableEventTypes.Contains(EventType);

        public bool IsDeleteable =>
            Status == StudentEventStatus.Active &&
            _deleteableEventTypes.Contains(EventType);

        private static readonly StudentEventEnum[] _editableEventTypes = [
            StudentEventEnum.MovedToStageOne,
            StudentEventEnum.MovedToStageTwo,
            StudentEventEnum.MovedToStageThree,
            StudentEventEnum.MovedToStageFour,
            StudentEventEnum.DeclinedMoveToStageSuggestion,
            StudentEventEnum.HomeVisitComments,
            StudentEventEnum.WelfareVisitComments,
            StudentEventEnum.HomeVisitManuallyRequested,
            StudentEventEnum.VisitOutcomeRecordedCompleteWithNotes,
            StudentEventEnum.VisitOutcomeRecordedFailedContact,
            StudentEventEnum.VisitOutcomeRecordedNoReply,
            StudentEventEnum.VisitOutcomeRecordedWithUrgentInfo,
            StudentEventEnum.BulkComment,
            StudentEventEnum.BulkResetStageZero,
            StudentEventEnum.BulkResetStageOne,
            StudentEventEnum.BulkResetStageTwo,
        ];

        /// <summary>
        /// Very few events can be deleted as most represent a thing that has happened,
        /// and deleting the event obscures what and why decisions are being made.<br/>
        /// For example, a Home Visit Complete with Notes changes the state of the home visit
        /// and deleting the event does not change that state.
        /// </summary>
        private static readonly StudentEventEnum[] _deleteableEventTypes = [
            StudentEventEnum.StudentNote,
        ];
    }

    public record class StudentEventIdentity
    {
        public required StudentIdentifier Student { get; init; }
        public required int EventId { get; init; }

        public override string ToString() => $"Event Identity: School {Student.SchoolId}, Student {Student.StudentId}, Event {EventId}";
    }
}
