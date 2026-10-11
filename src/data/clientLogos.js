// Client logos — first batch (1-52)
const batch1 = [
  "/assets/1-Cgf4iGJI.png", "/assets/2-DunYypkN.png", "/assets/3-D_sCUO_a.png",
  "/assets/4-JeVhaDKX.png", "/assets/5-Cpb-9NL-.png", "/assets/6-D42m9zeq.png",
  "/assets/7-CL_L_H7b.png", "/assets/8-BbrmXWGs.png", "/assets/9-Cv9mEXDJ.png",
  "/assets/10-DoF46dGp.png", "/assets/11-CR-C2MFk.png", "/assets/12-k4yqkkC0.png",
  "/assets/13-D9974n_9.png", "/assets/14-BxkgW_9R.png", "/assets/15-BswNbftK.png",
  "/assets/16-CwosF7ch.png", "/assets/17-DgoZw0k0.png", "/assets/18-DkBi2M-G.png",
  "/assets/19-CFlxv7jL.png", "/assets/20-B5B9AtWU.png", "/assets/21-D0lSpnGK.png",
  "/assets/22-BNywEkiv.png", "/assets/23-DxbOJUdm.png", "/assets/24-DN21duFe.png",
  "/assets/25-LH9YQqcG.png", "/assets/26-BMc3jJOE.png", "/assets/27-BjZhoGzO.png",
  "/assets/28-oaJXvS1Q.png", "/assets/29-DwkevFqH.png", "/assets/30-Bv5zVof0.png",
  "/assets/31-CORpYoDu.png", "/assets/32-BGStjle_.png", "/assets/33-BcFL_oWf.png",
  "/assets/34-BLC0ve-u.png", "/assets/35-Cj6Ilkgs.png", "/assets/36-C1Z0iYXN.png",
  "/assets/37-B7Iefeb0.png", "/assets/38-Dr7JnLd9.png", "/assets/39-BxO3H3s0.png",
  "/assets/40-DGAuoS5u.png", "/assets/41-BQvzPT-2.png", "/assets/42-8JYCG_N0.png",
  "/assets/43-DfqwVCi8.png", "/assets/44-DJHyYhBD.png", "/assets/45-C0h76R_G.png",
  "/assets/46-CvbMAYfh.png", "/assets/47-DzmHhWr1.png", "/assets/48-DnAk9hMo.png",
  "/assets/49-DiOBnKLn.png", "/assets/50-CDqdb66f.png", "/assets/51-CQCKj9vf.png",
  "/assets/52-DCuIcPqa.png",
];

// Client logos — second batch
const batch2 = [
  "/assets/1-CYPx8Zyg.png", "/assets/2-2a0NNIOY.png", "/assets/3-DO0R8Ha5.png",
  "/assets/4-DupdB3GX.png", "/assets/5-D4NWeV66.png", "/assets/6-CgG_7UPh.png",
  "/assets/7-VbWGBcoK.png", "/assets/8-gY2zSLxY.png", "/assets/9-9rqqNJsz.png",
  "/assets/10-DRLhOTVg.png", "/assets/11-BHcoX8ln.png", "/assets/12-BGqLHL6X.png",
  "/assets/13-jMk82JzE.png", "/assets/14-CRLd7X-z.png", "/assets/15-DX2CLz87.png",
  "/assets/16-Eax63G1f.png",
];

export const allClientLogos = [...batch1, ...batch2];

// Row 1 for mobile slider (batch1 first 34)
export const sliderRow1 = batch1.slice(0, 34);
// Row 2 for mobile slider (batch1 last 18 + batch2)
export const sliderRow2 = [...batch1.slice(34), ...batch2];
