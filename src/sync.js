// Chỉ giữ thông tin kết nối trong tab. Bản xuất chỉ chứa trạng thái học.
const personal = (() => {
  const repo = "github-mastery-data";
  let token = "", owner = "", base, busy = false, status = "";
  function panel() {
    const resume = Number.isInteger(s.last) && D[s.last]
      ? link("c"+s.last+"-p"+(s.part||0),"Đọc tiếp chương "+n(s.last)) : "";
    return `<section class="sync box pad noPrint" id="personal">
      <h2 style="margin-top:0">Đồng bộ cá nhân</h2>
      <p>Hãy cập nhật sách trên mọi thiết bị trước khi đồng bộ. Bản cũ không đọc được tiến độ phiên bản 2. Chỉ lưu lên GitHub khi bạn bấm nút. Trước khi đổi máy, lưu lên GitHub. Sang máy khác, tải về trước khi học. Mỗi bản mới tạo một commit riêng.</p>
      ${owner ? `<p><b>${owner}/${repo}</b> · Private</p>
        <div class="tools">
        ${btn("personal.run('push')","Lưu lên GitHub","primary")}
        ${btn("personal.run('pull')","Tải từ GitHub")}
        ${btn("personal.disconnect()","Ngắt kết nối")}
        </div>` :
        `<p>Tạo kho <b>${repo}</b> ở tài khoản cá nhân, chọn Private và thêm README. Cấp token ngắn hạn chỉ cho kho này với Contents → Read and write.</p>
        <div class="tools">${link("c22","Hướng dẫn chương 23")}
        ${linkExternal("Tạo kho","github.com/new?name="+repo)}
        ${linkExternal("Tạo token","github.com/settings/personal-access-tokens/new")}</div>
        <label>Fine-grained token<input type="password" id="pat" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="github_pat_…"></label>
        <small>Chỉ nhập trên bản tin cậy. Trên máy dùng chung, hãy ngắt kết nối trước khi rời máy. Nếu lộ token, thu hồi ngay trong GitHub Settings → Developer settings. Token gửi trực tiếp đến GitHub API và giữ trong bộ nhớ tab đến khi ngắt kết nối hoặc tải lại trang.</small>
        <div class="tools">${btn("personal.run('connect')","Kết nối GitHub","primary")}</div>`}
      <p role="status">${esc(busy ? "Đang liên hệ GitHub…" : status)}</p>
      ${resume}
    </section>`;
  }
  function update() {
    const box = $("#personal");
    if (!box) return;
    box.outerHTML = panel();
    $("#personal").querySelectorAll("button").forEach(el=>el.disabled=busy);
  }
  function disconnect() {
    if (busy) return;
    token = owner = "";
    base = undefined;
    status = "Đã ngắt kết nối. Tiến độ trên máy vẫn được giữ.";
    update();
  }
  async function api(path, body, allowMissing=false) {
    const res = await fetch("https://api.github.com"+path, {
      method: body ? "PUT" : "GET",
      headers: {Authorization:"Bearer "+token,Accept:"application/vnd.github+json",
                ...(body ? {"Content-Type":"application/json"} : {})},
      body:body ? JSON.stringify(body) : undefined,
      cache:"no-store", redirect:"error", credentials:"omit", referrerPolicy:"no-referrer",
      signal:AbortSignal.timeout(20000)
    });
    if (allowMissing && res.status === 404) return null;
    if (res.status === 401) {
      token = owner = "";
      base = undefined;
    }
    if (!res.ok) throw Error(({
      401:"Token không hợp lệ hoặc đã hết hạn. Hãy kết nối lại.",
      403:"Kiểm tra quyền Contents, hạn mức API và quy tắc của kho.",
      404:"Không tìm thấy kho hoặc token chưa được cấp quyền đọc.",
      409:"Xung đột phiên bản. Xuất bản trên máy rồi tải lại từ GitHub.",
      422:"Không ghi được. Kiểm tra phiên bản file và quy tắc nhánh."
    })[res.status] || "GitHub trả lỗi HTTP "+res.status);
    return res.json();
  }
  async function run(action) {
    if (busy || route !== "9") return;
    if (action === "connect") {
      const value = $("#pat").value.trim();
      $("#pat").value = "";
      if (!/^github_pat_[a-zA-Z0-9_]+$/.test(value)) {
        status="Hãy dùng fine-grained token bắt đầu bằng github_pat_.";
        update(); return;
      }
      token=value;
    }
    busy=true;
    update();
    try {
      const login = owner || (await api("/user")).login;
      if (!/^[a-z\d-]+$/i.test(login)) throw Error("Tài khoản không hợp lệ.");
      const root="/repos/"+login+"/"+repo;
      const meta=await api(root);
      if (meta.visibility !== "private" || meta.private !== true || meta.owner?.login !== login || meta.name !== repo)
        throw Error("Chỉ hỗ trợ kho riêng tư github-mastery-data thuộc tài khoản của bạn.");
      if (meta.size===0 && !(await api(root+"/branches")).length)
        throw Error("Hãy thêm README vào kho để tạo nhánh mặc định.");
      const path=root+"/contents/progress.json";
      const remote=await api(path,null,true);
      let state;
      if (remote) {
        if (remote.type!=="file" || !remote.sha || remote.encoding!=="base64" || remote.size>65536)
          throw Error("Không thể xác minh progress.json. Đã dừng thao tác.");
        state=readProgress(JSON.parse(atob(remote.content)));
      }
      if (action==="connect") {
        owner=login;
        base=remote?.sha;
        status=remote ? "Đã kết nối. Bản trên GitHub có "+D.filter((_,i)=>state["d"+i]).length+" chương đã học. Chọn tải hoặc lưu." : "Đã kết nối. Chưa thấy progress.json. Chọn Lưu lên GitHub để tạo.";
      } else if (action==="pull") {
        if (!remote) throw Error("Chưa tìm thấy progress.json. Kiểm tra quyền đọc hoặc lưu từ thiết bị đầu tiên.");
        if (route !== "9") throw Error("Mở lại Cài đặt để tải tiến độ.");
        if (!confirm("Thay tiến độ trên máy bằng bản của "+owner+" trên GitHub? Nếu cần giữ bản cũ, hủy và xuất JSON trước.")) return;
        s=state;
        base=remote.sha;
        const stored = await save(true);
        render(true);
        status=stored ? "Đã tải tiến độ về máy." : "Chỉ giữ trong tab vì trình duyệt chặn lưu trữ.";
      } else if (action==="push") {
        if (blocked || pending) throw Error("Hãy kiểm tra bản lưu cục bộ trước khi đồng bộ.");
        if (base!==remote?.sha) throw Error("Bản trên GitHub đã thay đổi. Đã dừng ghi. Xuất JSON trên máy trước khi tải lại và đối chiếu.");
        const content=snapshot(s);
        if (remote && content===snapshot(state)) {
          status="Tiến độ đã khớp. Không tạo commit mới."; return;
        }
        if (!confirm(remote ? "Thay progress.json trên GitHub bằng tiến độ máy này? Hai bản không tự gộp." : "Tạo progress.json trong kho riêng của "+owner+"?")) return;
        const result=await api(path,{message:"Cập nhật tiến độ GitHub Mastery",content:btoa(content),sha:base});
        base=result.content.sha;
        status="Đã lưu lên GitHub lúc "+new Date().toLocaleTimeString("vi-VN")+".";
      }
    } catch(e) {
      if (!owner) token="";
      status=e instanceof TypeError || e.name==="TimeoutError" ? "Không xác nhận được kết quả. Kiểm tra mạng và file trên GitHub trước khi thử lại." :
        e instanceof SyntaxError || e.name==="InvalidCharacterError" ? "progress.json không hợp lệ. Đã dừng thao tác." : e.message;
    } finally {
      busy=false;
      update();
      if (!$("#personal")) toast(status);
    }
  }
  return {panel,run,disconnect};
})();
