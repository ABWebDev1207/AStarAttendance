using System.Collections.Generic;

namespace AStarAttendance.Domain.Entities
{
    public class FilteredResult<TEntity, TFilterOptions>
    {
        public IEnumerable<TEntity> Data;
        public TFilterOptions Options;

        public FilteredResult(IEnumerable<TEntity> data, TFilterOptions options)
        {
            Data = data;
            Options = options;
        }
    }
}
