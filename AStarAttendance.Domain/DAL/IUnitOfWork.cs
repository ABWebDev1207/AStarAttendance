using AStarAttendance.Domain.DAL;

namespace AStarAttendance.DAL.Repositories
{
    public interface IUnitOfWork : IDisposable
    {
        public List<StudentEventDatabaseRecord> StudentChronology { get; }

        void Commit();
        void Rollback();
    }
}
