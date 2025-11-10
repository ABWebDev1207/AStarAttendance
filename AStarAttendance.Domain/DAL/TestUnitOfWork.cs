using AStarAttendance.DAL.Repositories;
using AStarAttendance.Domain.DAL;
using AStarAttendance.Domain.Entities.Student.StudentEvent;

namespace AStarAttendance.DAL.DomainInterface.Transactions
{
    public sealed class TestUnitOfWork : IUnitOfWork
    {
        #region Test Data
        private static readonly StudentEventDatabaseRecord[] _defaultEvents =
        [
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 1),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 1),
            CreateDefaultEvent(1, 1, 10),
            CreateDefaultEvent(1, 1, 10),
            CreateDefaultEvent(1, 1, 1),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 10),
            CreateDefaultEvent(1, 1, 1),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 1),
            CreateDefaultEvent(1, 1, 10),
            CreateDefaultEvent(2, 1, 1),
            CreateDefaultEvent(1, 1, 10),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 1, 5),
            CreateDefaultEvent(1, 2, 1),
            CreateDefaultEvent(1, 1, 1),
        ];

        private static StudentEventDatabaseRecord CreateDefaultEvent(int studentId, int schoolId, int eventType) => new()
        {
            Id = StubStudentChronologyRepository.GetEventId(),
            StudentId = studentId,
            SchoolId = schoolId,
            EventType = eventType,
            Date = DateTime.Now,
            UserName = "Sample User",
            Comment = "Sample Event",
            ActionId = null,
            HasDocument = false,
            PercentageAttendanceAtTimeOfEvent = 80,
            DateAdded = DateTime.Now,
            Status = (int)StudentEventStatus.Active,
            PreviousVersionId = null,
            DateDeleted = null,
            DeletedBy = null,
        };
        #endregion

        private static Guid? _openTransactionId;
        private static StudentEventDatabaseRecord[] _persistedChronology = _defaultEvents;

        private bool _disposed;
        private bool _completed;
        private readonly Guid _thisTransaction;

        public List<StudentEventDatabaseRecord> StudentChronology { get; } = [.. _persistedChronology];

        public TestUnitOfWork()
        {
            _openTransactionId = Guid.NewGuid();
            _thisTransaction = _openTransactionId.Value;
        }

        public void Commit()
        {
            ObjectDisposedException.ThrowIf(_disposed, this);

            if (_completed)
                return;

            if (_openTransactionId is null || _thisTransaction != _openTransactionId)
                return;

            try
            {
                _persistedChronology = [.. StudentChronology];

                _completed = true;
            }
            finally
            {
                Dispose();
            }
        }

        public void Rollback()
        {
            Dispose();
        }

        public void Dispose()
        {
            Dispose(true);
        }

        private void Dispose(bool disposing)
        {
            if (_disposed) return;

            if (disposing)
            {
                _openTransactionId = null;
            }

            _disposed = true;
        }
    }
}
