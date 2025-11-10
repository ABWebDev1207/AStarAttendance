namespace AStarAttendance.Domain.Exceptions
{
    /// <summary>
    /// Used when validating state transformations on domain entities
    /// </summary>
    public class InvalidEntityStateException()
        : Exception("The operation cannot be performed either because the entity is already in an invalid state, or will be left in an invalid state")
    {
    }
}
