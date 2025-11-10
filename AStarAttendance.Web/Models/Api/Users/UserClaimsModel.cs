namespace AStarAttendance.Web.Models.Api.Users
{
    public record class UserClaimsModel(
        int Id,
        string UserName,
        IEnumerable<KeyValuePair<string, string>> Claims
    );
}
