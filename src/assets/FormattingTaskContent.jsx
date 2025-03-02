export function modify(curTasks) {
    let ans = curTasks.map((ob, index) => {
      let str = ob.content;
      let ans = "",
        url = "",
        url_content = "";
      if (str.includes("[")) {
        url = str.substring(str.indexOf("(") + 1, str.lastIndexOf(")"));
        url_content = str.substring(str.indexOf("[") + 1, str.lastIndexOf("]"));
      }

      for (let c of str) {
        if (c == "[") break;
        ans += c;
      }

      return { index: index, ans: ans, url: url, url_content: url_content };
    });

    return ans;
  }