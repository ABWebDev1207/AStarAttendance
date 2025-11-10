using AStarAttendance.Domain.Entities;
using AStarAttendance.Domain.Exceptions;

namespace AStarAttendance.Web.Models.Api
{
    public record ApiResponse<T>(T? Data, string? Error)
    {
        public static ApiResponse<T> Success(T data) => new(data, null);
        public static ApiResponse<T> Failure(string error) => new(default, error);
        public static ApiResponse<T> Failure(Result result) => new(default, result.FailureReason);
        public static ApiResponse<T> Failure(UserFriendlyException exception) => new(default, exception.UserFriendlyMessage);
    };
}
