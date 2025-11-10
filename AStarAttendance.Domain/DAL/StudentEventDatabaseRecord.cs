namespace AStarAttendance.Domain.DAL
{
    public class StudentEventDatabaseRecord
    {
        public required int? Id { get; init; }
        public required int StudentId { get; init; }
        public required int SchoolId { get; init; }
        public required int EventType { get; init; }
        public required DateTime Date { get; init; }
        public required string UserName { get; init; }
        public required string Comment { get; init; }
        public required int? ActionId { get; init; }
        public required bool HasDocument { get; init; }
        public required double PercentageAttendanceAtTimeOfEvent { get; init; }
        public required DateTime DateAdded { get; init; }
        public required int Status { get; init; }
        public required int? PreviousVersionId { get; init; }
        public required DateTime? DateDeleted { get; init; }
        public required string? DeletedBy { get; init; }
    }
}
