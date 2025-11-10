using System;

namespace AStarAttendance.Domain.Exceptions
{
	public class NotFoundException : Exception
	{
		public NotFoundException(string message) : base(message)
		{ }
	}
}
