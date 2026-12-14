---
title: Batch review
description: "Assign recordings to a {term:site} or {term:point}, check the recorder's UTC offset, and fix file warnings before confirming an upload."
weight: 80
---

The review page will show warnings or errors if there is something wrong with a file or its metadata that won't allow it to be processed. 

- {{< icon "upload-warning" >}} **Warning:** A problem with the metadata, such as a missing site or UTC offset.
- {{< icon "upload-error" >}} **Error:** Usually related to problems with the file contents. 

Not sure about a warning or error? [Check what the file problem means](file-problems.md) before confirming. 

### Assigning sites or points and UTC offsets

Most warnings can be fixed by adding these two pieces of metadata:

1. Choose the **site** or **point** where
   those files were recorded. This uses a **searchable** dropdown select list: if you don't see your site name in the top-10 list, start typing to find more results. If it's missing from the list, create the site or point in the project and refresh Review.
2. Set the **UTC offset** to the time used by the **recorder's clock**. For
   example, if it stayed on UTC+10 all summer, choose `+10:00` even if local
   wall clocks moved forward. Check deployment notes if you are unsure.

Use **Recursive** only if the same location and offset apply to **every**
   folder below the one you specified metadata for. Don't apply one setting to a whole drive containing
   different sensors.


### After fixing metadata

1. Choose **Check changes**. This takes you back to the previous metadata extraction step, which removes the warnings based on the location and UTC metadata you supplied. 

2. If files need replacing or regrouping, choose **Upload more files**
   to return to the transfer stage.

3. Once the locations, times and file counts are correct, choose **Continue**
   and confirm. Files with errors may be left out; continuing is not a way to
   repair them.


> [!IMPORTANT]
> - Don't continue if there are lots of warnings.
> - Don't choose **Continue without checking changes** just to
> get past a warning. If you do that, the upload process will continue to the next step and any files with warnings will be skipped. 
