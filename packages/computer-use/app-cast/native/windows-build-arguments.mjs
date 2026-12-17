/** Return MSVC arguments for the Windows app-cast helper. */
export function windowsBuildArguments({ header, source, object, output, library }) {
  return [
    '/nologo', '/std:c++17', '/EHsc', '/MD', '/O2', '/utf-8', '/D_WIN32_WINNT=0x0A00',
    '/D_SILENCE_EXPERIMENTAL_COROUTINE_DEPRECATION_WARNINGS',
    '/I' + header, source, '/Fo' + object, '/Fe' + output, library,
    '/link', 'windowsapp.lib', 'd3d11.lib', 'd3dcompiler.lib', 'dxgi.lib', 'user32.lib', 'advapi32.lib', 'bcrypt.lib',
  ]
}
