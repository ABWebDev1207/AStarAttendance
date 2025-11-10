namespace AStarAttendance.Domain.Entities.Student
{
    public class Student : BaseEntity
    {
        public required StudentIdentifier StudentIdentifier { get; set; }
        public required string Forename { get; set; }
        public required string Surname { get; set; }
        public required string? RegistrationGroup { get; set; }

        public string FormattedName => $"{Surname}, {Forename}";
    }
}
