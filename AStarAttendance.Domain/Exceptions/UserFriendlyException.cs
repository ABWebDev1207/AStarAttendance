using System;

namespace AStarAttendance.Domain.Exceptions
{
    /// <summary>
    /// A system exception that can be caught and safely bubbled to the UI in a way that the user can interpret.
    /// </summary>
    /// <remarks>
    /// See the user-friendly messaging rules on <see cref="UserFriendlyMessage">UserFriendlyMessage</see>
    /// </remarks>
    public class UserFriendlyException : Exception
    {
        public UserFriendlyException(string exceptionMessage, string userFriendlyMessage, Exception? innerException = null)
            : base(exceptionMessage, innerException)
        {
            UserFriendlyMessage = userFriendlyMessage;
        }

        /// <summary>
        /// An error message relating to this exception that we can show to users.
        /// </summary>
        /// <remarks>
        /// When creating a message:
        /// <list type="bullet">
        /// <item>Try to keep it short, aim for 5 words</item>
        /// <item>Do not use contractions like "isn't"</item>
        /// <item>Do not use words that can have multiple meanings, like "environment"</item>
        /// <item>Do not expose technical details</item>
        /// <item>Do not include entity IDs, unless they are specifically relevant to the action the user needs to take</item>
        /// <item>Do not say "could not do this", instead simply say what is wrong: "Unable to save because no name was provided" = "No name was provided"</item>
        /// <item>Inherently tell the user what they can do to solve the problem, e.g. "No message type was selected"</item>
        /// <item>
        /// Avoid direct instructions like "Set X on your school's configuration page" because they might not be relevant to the user's permissions or knowledge.
        /// Prefer inherent messaging like "X is not set on your school's configuration page".
        /// </item>
        /// <item>Do not use full stops, the UI will handle them if needed</item>
        /// </list>
        /// </remarks>
        public string UserFriendlyMessage { get; }
    }
}
