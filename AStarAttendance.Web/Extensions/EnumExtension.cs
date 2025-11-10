using System.ComponentModel.DataAnnotations;
using System.Reflection;
using System.Text.RegularExpressions;

namespace AStarAttendance.Web.Extensions
{
    public static class EnumExtension
    {
        public static string DisplayName<T>(this T enumValue) where T : IComparable, IFormattable, IConvertible
        {
            if (!typeof(T).IsEnum)
                throw new ArgumentException("Argument must be of type Enum");

            DisplayAttribute displayAttribute = enumValue.GetType()
                                                         .GetMember(enumValue.ToString())
                                                         .First()
                                                         .GetCustomAttribute<DisplayAttribute>();

            string displayName = displayAttribute?.GetName();

            return displayName ?? Humanize(enumValue.ToString());
        }

        /// <summary>
        /// Input is TestTestTest, output is Test Test Test
        /// </summary>
        /// <param name="enumStr"></param>
        /// <returns></returns>
        private static string Humanize(string enumStr)
        {
            return Regex.Replace(enumStr, "[a-z][A-Z]", m => $"{m.Value[0]} {char.ToUpper(m.Value[1])}");
        }
    }
}
