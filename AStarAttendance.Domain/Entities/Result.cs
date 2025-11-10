using AStarAttendance.Domain.Exceptions;

namespace AStarAttendance.Domain.Entities
{
    /// <summary>
    /// Allows handling failures in a user-friendly way
    /// </summary>
    public record class Result
    {
        protected Result(ResultStatusEnum status, string? failureReason)
        {
            Status = status;
            FailureReason = failureReason;
        }

        public ResultStatusEnum Status { get; }
        public string? FailureReason { get; }

        public bool IsSuccess => Status == ResultStatusEnum.Success;
        public bool IsFailure => Status == ResultStatusEnum.Failure;

        public static Result Success() => new(ResultStatusEnum.Success, null);

        /// <param name="userFriendlyFailureReason">
        /// See the user-friendly messaging rules on <see cref="UserFriendlyException.UserFriendlyMessage">UserFriendlyMessage</see>
        /// </param>
        public static Result Failure(string userFriendlyFailureReason) => new(ResultStatusEnum.Failure, userFriendlyFailureReason);
        public static Result Failure(UserFriendlyException exception) => new(ResultStatusEnum.Failure, exception.UserFriendlyMessage);
        public static Result Failure(Result result) => new(ResultStatusEnum.Failure, result.FailureReason);
    }

    /// <summary>
    /// Allows handling failures in a user-friendly way
    /// </summary>
    public record class Result<T> : Result
    {
        protected Result(ResultStatusEnum status, string? failureReason, T? data)
            : base(status, failureReason)
        {
            Data = data;
        }

        /// <summary>
        /// The resulting data. When the result is success, this will not be null.
        /// </summary>
        public T? Data { get; }

        public static Result<T> Success(T data) => new(ResultStatusEnum.Success, null, data);

        /// <param name="userFriendlyFailureReason">
        /// See the user-friendly messaging rules on <see cref="UserFriendlyException.UserFriendlyMessage">UserFriendlyMessage</see>
        /// </param>
        new public static Result<T> Failure(string userFriendlyFailureReason) => new(ResultStatusEnum.Failure, userFriendlyFailureReason, default);
        new public static Result<T> Failure(UserFriendlyException exception) => new(ResultStatusEnum.Failure, exception.UserFriendlyMessage, default);
        new public static Result<T> Failure(Result result) => new(ResultStatusEnum.Failure, result.FailureReason, default);
    }

    public enum ResultStatusEnum
    {
        Success,
        Failure
    }
}
